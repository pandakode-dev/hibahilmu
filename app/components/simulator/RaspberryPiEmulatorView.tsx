"use client";

import React, { useRef, useState } from "react";
import { Camera, Cpu, Play, Sliders, Square, Upload } from "lucide-react";
import { hitungRuleBasedBibitSawit } from "./raspiVisionConfig";
import { RaspiCircuitCanvas, RaspiNode, RaspiWire } from "./RaspiCircuitCanvas";
import { RaspiComponentPalette, ItemPaletRaspi } from "./RaspiComponentPalette";
import {
  FILE_PYTHON_DEFAULTS,
  RaspiOsDesktopWindow,
  RiwayatSawitDb,
} from "./RaspiOsDesktopWindow";

const INITIAL_NODES: RaspiNode[] = [
  { id: "rpi-main", tipe: "raspberry_pi_4b", label: "Raspberry Pi 4 Model B", x: 18, y: 24 },
  { id: "rpi-cam", tipe: "raspi_cam_module3", label: "Pi Camera Module 3", x: 280, y: 24 },
  { id: "rpi-tft", tipe: "lcd_tft_touch_35", label: "LCD TFT Touchscreen 3.5\"", x: 285, y: 205 },
  { id: "rpi-led1", tipe: "raspi_led", label: "LED Indikator", x: 510, y: 215 },
];

const INITIAL_WIRES: RaspiWire[] = [
  { id: "rw-1", dariId: "rpi-main", pinAsal: "CSI0", keId: "rpi-cam", pinTujuan: "CSI_RIBBON", warna: "#f97316" },
  { id: "rw-3", dariId: "rpi-main", pinAsal: "HDMI0", keId: "rpi-tft", pinTujuan: "HDMI_IN", warna: "#22c55e" },
  { id: "rw-4", dariId: "rpi-main", pinAsal: "GPIO11", keId: "rpi-tft", pinTujuan: "TOUCH_SPI", warna: "#eab308" },
  { id: "rw-5", dariId: "rpi-main", pinAsal: "GPIO17", keId: "rpi-led1", pinTujuan: "ANODA", warna: "#ef4444" },
];

export const RaspberryPiEmulatorView: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [nodes, setNodes] = useState<RaspiNode[]>(INITIAL_NODES);
  const [wires, setWires] = useState<RaspiWire[]>(INITIAL_WIRES);
  const [sedangJalan, setSedangJalan] = useState<boolean>(true);
  const [gpioState, setGpioState] = useState<Record<string, boolean>>({ GPIO17: true });

  const [kodeBibit, setKodeBibit] = useState<string>("B001");
  const [persenHijau, setPersenHijau] = useState<number>(85);
  const [persenKering, setPersenKering] = useState<number>(3);
  const [jumlahPelepah, setJumlahPelepah] = useState<number>(7);
  const [previewFoto, setPreviewFoto] = useState<string | null>(null);

  const [fileAktif, setFileAktif] = useState<string>("main_qc_sawit.py");
  const [filesPython, setFilesPython] = useState<Record<string, string>>(FILE_PYTHON_DEFAULTS);

  const [riwayatDb, setRiwayatDb] = useState<RiwayatSawitDb[]>([
    { id: 1, kode: "B001", waktu: "08:15:00", hijau: 85, kering: 3, pelepah: 7, skor: 100, kategori: "BAIK" },
  ]);

  const [logTerminal, setLogTerminal] = useState<string[]>([
    "Raspberry Pi OS (64-bit Bookworm) — Kernel Linux 6.6 aarch64",
    "pi@raspberrypi:~ $ python3 main_qc_sawit.py",
    "[OK] Pi Cam 3 (CSI0), USB Webcam (USB3), LCD TFT (HDMI0), & LED (GPIO17) terhubung.",
    "[QC SAWIT] B001 | Hijau: 85% | Kering: 3% | Pelepah: 7 -> Skor: 100 (BAIK)",
  ]);

  const hasil = hitungRuleBasedBibitSawit(persenHijau, persenKering, jumlahPelepah, 6);

  const tambahLog = (pesan: string) => {
    const jam = new Date().toLocaleTimeString("id-ID", { hour12: false });
    setLogTerminal((prev) => [...prev.slice(-30), `[${jam}] ${pesan}`]);
  };

  const jalankanKodePython = (kode: string, namaFile: string) => {
    setSedangJalan(true);
    tambahLog(`pi@raspberrypi:~ $ python3 ${namaFile}`);

    // 1. Parse perintah GPIO.output(pin, HIGH/LOW) langsung ke state GPIO rangkaian
    const updateGpio: Record<string, boolean> = { ...gpioState };
    const regexGpio = /GPIO\.output\(\s*(\d+)\s*,\s*(?:GPIO\.)?(HIGH|LOW|1|0|True|False)\s*\)/g;
    let m: RegExpExecArray | null;
    while ((m = regexGpio.exec(kode)) !== null) {
      const pinBcm = `GPIO${m[1]}`;
      const isHigh = m[2] === "HIGH" || m[2] === "1" || m[2] === "True";
      updateGpio[pinBcm] = isHigh;
      tambahLog(`[RPi.GPIO] ${pinBcm} -> ${isHigh ? "HIGH (3.3V)" : "LOW (0V)"}`);
    }
    setGpioState(updateGpio);

    // 2. Parse print("...") dari kode Python
    const regexPrint = /print\(\s*["']([^"']+)["']\s*\)/g;
    while ((m = regexPrint.exec(kode)) !== null) {
      tambahLog(m[1]);
    }

    // 3. Jika menjalankan proyek sawit, tampilkan hasil kalkulasi Rule-Based Scoring
    if (kode.includes("hitung_rule_based_scoring")) {
      tambahLog(
        `[QC SAWIT] ${kodeBibit} | Hijau:${persenHijau}% (S:${hasil.sWarna}) | Kering:${persenKering}% (S:${hasil.sFisik}) | Pelepah:${jumlahPelepah} (S:${hasil.sPelepah}) => SKOR ${hasil.sAkhir} (${hasil.kategori})`
      );
    }
  };

  const handleExecTerminal = (cmd: string) => {
    tambahLog(`pi@raspberrypi:~ $ ${cmd}`);
    const lower = cmd.toLowerCase();
    if (lower === "clear") {
      setLogTerminal(["pi@raspberrypi:~ $ "]);
    } else if (lower === "help") {
      tambahLog("Perintah tersedia: ls, python3 main_qc_sawit.py, python3 gpio_control.py, pinout, vcgencmd measure_temp, uname -a, clear");
    } else if (lower === "ls") {
      tambahLog(Object.keys(filesPython).join("   ") + "   citra/   sawit_qc.db");
    } else if (lower === "uname -a") {
      tambahLog("Linux raspberrypi 6.6.51+rpt-rpi-2712 #1 SMP PREEMPT Debian aarch64 GNU/Linux");
    } else if (lower === "vcgencmd measure_temp") {
      tambahLog("temp=46.2'C");
    } else if (lower === "pinout") {
      const aktif = Object.entries(gpioState).filter(([, v]) => v).map(([k]) => k);
      tambahLog(`Raspberry Pi 5 (40-Pin) | GPIO HIGH aktif: ${aktif.length ? aktif.join(", ") : "Tidak ada"}`);
    } else if (lower.startsWith("python3 ")) {
      const target = cmd.slice(8).trim();
      if (filesPython[target]) {
        jalankanKodePython(filesPython[target], target);
      } else {
        tambahLog(`python3: can't open file '${target}': [Errno 2] No such file or directory`);
      }
    } else {
      tambahLog(`bash: ${cmd}: command not found (ketik 'help' untuk daftar perintah)`);
    }
  };

  const handleSimpanPemeriksaan = () => {
    const jam = new Date().toLocaleTimeString("id-ID", { hour12: false });
    setRiwayatDb((prev) => [
      {
        id: Date.now(),
        kode: kodeBibit,
        waktu: jam,
        hijau: persenHijau,
        kering: persenKering,
        pelepah: jumlahPelepah,
        skor: hasil.sAkhir,
        kategori: hasil.kategori,
      },
      ...prev,
    ]);
    tambahLog(`[SQLite3] INSERT INTO pemeriksaan (${kodeBibit}, skor=${hasil.sAkhir}, kategori=${hasil.kategori}) OK.`);
  };

  const handleUploadFotoDaun = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setPreviewFoto(dataUrl);
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 160;
        canvas.height = 120;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, 160, 120);
        const px = ctx.getImageData(0, 0, 160, 120).data;
        let hijau = 0;
        let kering = 0;
        let total = 0;
        for (let i = 0; i < px.length; i += 4) {
          const r = px[i] / 255;
          const g = px[i + 1] / 255;
          const b = px[i + 2] / 255;
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const d = max - min;
          const s = max === 0 ? 0 : d / max;
          let h = 0;
          if (d !== 0) {
            if (max === r) h = ((g - b) / d) % 6;
            else if (max === g) h = (b - r) / d + 2;
            else h = (r - g) / d + 4;
            h = Math.round(h * 60);
            if (h < 0) h += 360;
          }
          if (s > 0.18 && max > 0.12) {
            if (h >= 65 && h <= 165) { hijau++; total++; }
            else if (h >= 15 && h < 65) { kering++; total++; }
          }
        }
        if (total > 0) {
          const pH = Math.round((hijau / total) * 100);
          const pK = Math.min(50, Math.round((kering / total) * 100));
          setPersenHijau(pH);
          setPersenKering(pK);
          tambahLog(`[OpenCV HSV] Foto "${file.name}" -> Hijau: ${pH}%, Kering: ${pK}%`);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-slate-950 border border-emerald-500/30 rounded-3xl p-4 space-y-4 text-white">
      {/* HEADER UTAMA */}
      <div className="flex flex-wrap justify-between items-center gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-2xl bg-rose-600/20 border border-rose-500/40 text-rose-400">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-black text-base sm:text-lg text-white">
              🍓 Raspberry Pi 5 Workbench &amp; Mini OS (Rangkaian + Python 3 + LXTerminal)
            </h2>
            <p className="text-xs text-slate-400">
              Rangkai kabel GPIO/CSI/USB/HDMI langsung di kanvas, lalu jalankan skrip Python 3 di Raspberry Pi OS.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => jalankanKodePython(filesPython[fileAktif] || "", fileAktif)}
            className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> Run {fileAktif}
          </button>
          <button
            type="button"
            onClick={() => {
              setSedangJalan(false);
              tambahLog("[STOP] Raspberry Pi dihentikan.");
            }}
            className="px-3 py-2 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/40 font-black text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Square className="w-3.5 h-3.5" /> Stop
          </button>
        </div>
      </div>

      {/* BARIS 1: KANVAS RANGKAIAN INTERAKTIF + PANEL PARAMETER CITRA */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-8 space-y-3">
          <RaspiComponentPalette
            onTambahKlik={(item: ItemPaletRaspi) => {
              const count = nodes.filter((n) => n.tipe === item.tipe).length + 1;
              setNodes((prev) => [
                ...prev,
                {
                  id: `${item.tipe}-${Date.now()}`,
                  tipe: item.tipe,
                  label: count > 1 ? `${item.label} #${count}` : item.label,
                  x: 470 + (count % 3) * 20,
                  y: 35 + (count % 3) * 20,
                },
              ]);
              tambahLog(`[PALET] ${item.label} ditambahkan ke kanvas.`);
            }}
          />
          <RaspiCircuitCanvas
            nodes={nodes}
            setNodes={setNodes}
            wires={wires}
            setWires={setWires}
            gpioState={gpioState}
            sedangJalan={sedangJalan}
            persenHijau={persenHijau}
            persenKering={persenKering}
            jumlahPelepah={jumlahPelepah}
            onLog={tambahLog}
          />
        </div>

        <div className="xl:col-span-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3.5">
          <div className="flex items-center justify-between">
            <span className="font-black text-xs text-amber-300 uppercase flex items-center gap-1.5">
              <Sliders className="w-4 h-4" /> Input Kamera &amp; Pelepah
            </span>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-2.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] flex items-center gap-1 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" /> Uji Foto Daun
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleUploadFotoDaun} className="hidden" />
          </div>

          {previewFoto && (
            <div className="flex items-center gap-2.5 bg-slate-950 border border-slate-800 rounded-xl p-2">
              <img src={previewFoto} alt="Daun" className="w-14 h-10 object-cover rounded-lg border border-slate-700" />
              <div className="text-[11px] text-slate-300">
                <div className="font-bold text-emerald-300 flex items-center gap-1">
                  <Camera className="w-3 h-3" /> HSV Foto Aktif
                </div>
                Hijau {persenHijau}% | Kering {persenKering}%
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 text-xs">
            <label className="text-slate-400 font-bold">Kode Bibit:</label>
            <input
              type="text"
              value={kodeBibit}
              onChange={(e) => setKodeBibit(e.target.value)}
              className="flex-1 px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 font-mono font-bold text-emerald-300"
            />
          </div>

          <div className="space-y-1 text-xs">
            <div className="flex justify-between font-bold">
              <span className="text-emerald-300">Warna Hijau Daun (HSV)</span>
              <span className="font-mono text-amber-300">{persenHijau}% (S:{hasil.sWarna})</span>
            </div>
            <input type="range" min={0} max={100} value={persenHijau} onChange={(e) => setPersenHijau(Number(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
          </div>

          <div className="space-y-1 text-xs">
            <div className="flex justify-between font-bold">
              <span className="text-rose-300">Daun Kering / Rusak</span>
              <span className="font-mono text-amber-300">{persenKering}% (S:{hasil.sFisik})</span>
            </div>
            <input type="range" min={0} max={50} value={persenKering} onChange={(e) => setPersenKering(Number(e.target.value))} className="w-full accent-rose-400 cursor-pointer" />
          </div>

          <div className="space-y-1 text-xs">
            <div className="flex justify-between font-bold">
              <span className="text-sky-300">Jumlah Pelepah (Acuan 6)</span>
              <span className="font-mono text-amber-300">{jumlahPelepah} (S:{hasil.sPelepah})</span>
            </div>
            <input type="range" min={1} max={12} value={jumlahPelepah} onChange={(e) => setJumlahPelepah(Number(e.target.value))} className="w-full accent-sky-400 cursor-pointer" />
          </div>

          <div className="bg-slate-950 border border-emerald-500/40 rounded-2xl p-3 flex justify-between items-center">
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">Skor Rule-Based</div>
              <div className="text-2xl font-mono font-black text-white">{hasil.sAkhir}</div>
            </div>
            <span
              className={`px-3 py-1.5 rounded-xl font-black text-sm ${
                hasil.kategori === "BAIK"
                  ? "bg-emerald-500 text-slate-950"
                  : hasil.kategori === "SEDANG"
                  ? "bg-amber-400 text-slate-950"
                  : "bg-rose-500 text-white"
              }`}
            >
              {hasil.kategori}
            </span>
          </div>
        </div>
      </div>

      {/* BARIS 2: MINI RASPBERRY PI OS (THONNY PYTHON IDE + LXTERMINAL + CHROMIUM FLASK) */}
      <RaspiOsDesktopWindow
        sedangJalan={sedangJalan}
        fileAktif={fileAktif}
        setFileAktif={setFileAktif}
        filesPython={filesPython}
        setFilesPython={setFilesPython}
        onRunPython={jalankanKodePython}
        onStopPython={() => {
          setSedangJalan(false);
          tambahLog("[STOP] Eksekusi Python dihentikan.");
        }}
        logTerminal={logTerminal}
        onExecTerminal={handleExecTerminal}
        kodeBibit={kodeBibit}
        persenHijau={persenHijau}
        persenKering={persenKering}
        jumlahPelepah={jumlahPelepah}
        riwayatDb={riwayatDb}
        onSimpanPemeriksaan={handleSimpanPemeriksaan}
      />
    </div>
  );
};