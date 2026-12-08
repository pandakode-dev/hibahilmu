// app/components/simulator/raspiPyodideEngine.ts

export interface RaspiInterfaceConfig {
  camera: boolean;
  spi: boolean;
  i2c: boolean;
  ssh: boolean;
}

export interface KonteksEksekusiPython {
  gpioState: Record<string, boolean>;
  raspiConfig: RaspiInterfaceConfig;
  persenHijau: number;
  persenKering: number;
  jumlahPelepah: number;
  kodeBibit: string;
  onGpioWrite: (pinBcm: string, isHigh: boolean) => void;
  onPrint: (teks: string) => void;
  onCaptureFile: (path: string) => void;
}

declare global {
  interface Window {
    loadPyodide?: (opts: { indexURL: string }) => Promise<any>;
    __raspiPyodideInstance?: any;
    __raspiBridge?: {
      gpioWrite: (pin: number, val: number) => void;
      gpioRead: (pin: number) => number;
      log: (msg: string) => void;
      checkCamera: () => boolean;
      captureFile: (path: string) => void;
      getSensorData: () => { hijau: number; kering: number; pelepah: number; kode: string };
    };
  }
}

let sedangMemuatPromise: Promise<any> | null = null;

function muatScriptPyodideCdn(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") return reject(new Error("SSR"));
    if (window.loadPyodide) return resolve();

    const existing = document.getElementById("pyodide-cdn-script");
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error("Gagal memuat Pyodide CDN")));
      return;
    }

    const script = document.createElement("script");
    script.id = "pyodide-cdn-script";
    script.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Gagal memuat Pyodide CDN"));
    document.head.appendChild(script);
  });
}

export async function siapkanPyodide(onStatus?: (st: string) => void): Promise<any | null> {
  if (typeof window === "undefined") return null;
  if (window.__raspiPyodideInstance) return window.__raspiPyodideInstance;
  if (sedangMemuatPromise) return sedangMemuatPromise;

  sedangMemuatPromise = (async () => {
    try {
      onStatus?.("Memuat Python 3.12 (Pyodide)...");
      await muatScriptPyodideCdn();
      if (!window.loadPyodide) return null;

      const pyodide = await window.loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/",
      });

      // Suntikkan modul virtual RPi.GPIO, picamera2, cv2, dan numpy ringan ke sys.modules
      await pyodide.runPythonAsync(`
import sys, types, js

def _bridge():
    return js.window.__raspiBridge

# Redirect stdout ke LXTerminal
class _RaspiStdout:
    def write(self, s):
        if s and s.strip():
            _bridge().log(str(s).rstrip())
    def flush(self):
        pass

sys.stdout = _RaspiStdout()
sys.stderr = _RaspiStdout()

# 1. Modul Virtual RPi.GPIO
rpi_pkg = types.ModuleType("RPi")
gpio_mod = types.ModuleType("RPi.GPIO")
gpio_mod.BCM = 11
gpio_mod.BOARD = 10
gpio_mod.OUT = 0
gpio_mod.IN = 1
gpio_mod.HIGH = 1
gpio_mod.LOW = 0
gpio_mod.PUD_UP = 22
gpio_mod.PUD_DOWN = 21

def _setmode(m): pass
def _setwarnings(f): pass
def _setup(pin, mode, pull_up_down=None): pass
def _output(pin, val):
    _bridge().gpioWrite(int(pin), 1 if val else 0)
def _input(pin):
    return int(_bridge().gpioRead(int(pin)))
def _cleanup(): pass

gpio_mod.setmode = _setmode
gpio_mod.setwarnings = _setwarnings
gpio_mod.setup = _setup
gpio_mod.output = _output
gpio_mod.input = _input
gpio_mod.cleanup = _cleanup
rpi_pkg.GPIO = gpio_mod
sys.modules["RPi"] = rpi_pkg
sys.modules["RPi.GPIO"] = gpio_mod

# 2. Modul Virtual picamera2 (Cek status raspi-config Camera CSI!)
picam_mod = types.ModuleType("picamera2")
class Picamera2:
    def __init__(self):
        if not _bridge().checkCamera():
            raise RuntimeError("Camera CSI belum aktif! Jalankan 'sudo raspi-config' -> aktifkan Camera CSI.")
    def create_still_configuration(self):
        return {"main": {"size": (640, 480)}}
    def configure(self, cfg): pass
    def start(self): pass
    def stop(self): pass
    def capture_file(self, path):
        _bridge().captureFile(str(path))
        _bridge().log(f"[Picamera2] Citra tersimpan di {path}")

picam_mod.Picamera2 = Picamera2
sys.modules["picamera2"] = picam_mod

# 3. Modul Virtual cv2 (OpenCV HSV terhubung dengan sensor/foto aktif)
cv2_mod = types.ModuleType("cv2")
cv2_mod.COLOR_BGR2HSV = 40
def _imread(p): return {"path": p}
def _resize(img, sz): return img
def _blur(img, k, s): return img
def _cvtColor(img, code): return img
def _inRange(hsv, low, high):
    data = _bridge().getSensorData()
    if low[0] >= 35: return ("hijau", int(data.hijau))
    if low[0] >= 20: return ("kuning", max(0, 100 - int(data.hijau) - int(data.kering)))
    return ("kering", int(data.kering))
def _countNonZero(mask):
    if isinstance(mask, tuple): return mask[1]
    return 100

cv2_mod.imread = _imread
cv2_mod.resize = _resize
cv2_mod.GaussianBlur = _blur
cv2_mod.cvtColor = _cvtColor
cv2_mod.inRange = _inRange
cv2_mod.countNonZero = _countNonZero
sys.modules["cv2"] = cv2_mod

# 4. Stub numpy & sqlite3 aman
if "numpy" not in sys.modules:
    np_mod = types.ModuleType("numpy")
    np_mod.array = lambda x: list(x)
    np_mod.mean = lambda x: sum(x)/max(1, len(x))
    sys.modules["numpy"] = np_mod
`);

      window.__raspiPyodideInstance = pyodide;
      onStatus?.("Python 3.12 Siap");
      return pyodide;
    } catch {
      onStatus?.("Mode Fallback (Offline)");
      return null;
    } finally {
      sedangMemuatPromise = null;
    }
  })();

  return sedangMemuatPromise;
}

export async function jalankanPythonNyata(
  kode: string,
  ctx: KonteksEksekusiPython,
  onStatus?: (st: string) => void
): Promise<boolean> {
  // Pasang bridge agar Python bisa membaca/menulis langsung ke state React
  window.__raspiBridge = {
    gpioWrite: (pin: number, val: number) => {
      const idPin = `GPIO${pin}`;
      ctx.onGpioWrite(idPin, val === 1);
      ctx.onPrint(`[RPi.GPIO] ${idPin} -> ${val === 1 ? "HIGH (3.3V)" : "LOW (0V)"}`);
    },
    gpioRead: (pin: number) => (ctx.gpioState[`GPIO${pin}`] ? 1 : 0),
    log: (msg: string) => ctx.onPrint(msg),
    checkCamera: () => ctx.raspiConfig.camera,
    captureFile: (path: string) => ctx.onCaptureFile(path),
    getSensorData: () => ({
      hijau: ctx.persenHijau,
      kering: ctx.persenKering,
      pelepah: ctx.jumlahPelepah,
      kode: ctx.kodeBibit,
    }),
  };

  const pyodide = await siapkanPyodide(onStatus);
  if (pyodide) {
    try {
      await pyodide.runPythonAsync(kode);
      return true;
    } catch (err: any) {
      const msg = String(err?.message || err);
      const barisAkhir = msg.split("\n").filter(Boolean).slice(-2).join(" | ");
      ctx.onPrint(`[Python Error] ${barisAkhir}`);
      return false;
    }
  }

  // Fallback ringan jika pengguna sedang offline tanpa akses CDN Pyodide
  const regexGpio = /GPIO\.output\(\s*(\d+)\s*,\s*(?:GPIO\.)?(HIGH|LOW|1|0|True|False)\s*\)/g;
  let m: RegExpExecArray | null;
  while ((m = regexGpio.exec(kode)) !== null) {
    const isHigh = m[2] === "HIGH" || m[2] === "1" || m[2] === "True";
    ctx.onGpioWrite(`GPIO${m[1]}`, isHigh);
    ctx.onPrint(`[RPi.GPIO] GPIO${m[1]} -> ${isHigh ? "HIGH (3.3V)" : "LOW (0V)"}`);
  }
  const regexPrint = /print\(\s*["']([^"']+)["']\s*\)/g;
  while ((m = regexPrint.exec(kode)) !== null) {
    ctx.onPrint(m[1]);
  }
  return true;
}