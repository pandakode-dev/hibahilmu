"use client";

import React, { useRef, useState } from "react";
import { Camera, Cpu, Play, Sliders, Square, Upload } from "lucide-react";
import { hitungRuleBasedBibitSawit } from "./raspiVisionConfig";
import { jalankanPythonNyata, RaspiInterfaceConfig } from "./raspiPyodideEngine";
import { buatInitialVirtualFs, eksekusiPerintahBash, VirtualFsState } from "./raspiVirtualFs";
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
  const [lcdFontScale, setLcdFontScale] = useState<number>(1.0);
  const [pyodideStatus, setPyodideStatus] = useState<string>("Python 3.12");
  const [sedangBoot, setSedangBoot] = useState<boolean>(false);
  const [bukaConfig, setBukaConfig] = useState<boolean>(false);
  const [raspiConfig, setRaspiConfig] = useState<RaspiInterfaceConfig>({
    camera: true,
    spi: true,
    i2c: true,
    ssh: true,
  });
  const [vfs, setVfs] = useState<VirtualFsState>(() => buatInitialVirtualFs(FILE_PYTHON_DEFAULTS));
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
    "[OK] Pi Cam 3 (CSI0), LCD TFT (HDMI0), & LED (GPIO17) terhubung.",
    "[QC SAWIT] B001 | Hijau: 85% | Kering: 3% | Pelepah: 7 -> Skor: 100 (BAIK)",
  ]);

  const hasil = hitungRuleBasedBibitSawit(persenHijau, persenKering, jumlahPelepah, 6);

  const tambahLog = (pesan: string) => {
    const jam = new Date().toLocaleTimeString("id-ID", { hour12: false });
    setLogTerminal((prev) => [...prev.slice(-30), `[${jam}] ${pesan}`]);
  };

  const muatPresetRaspi = (preset: "pa_sawit" | "kiosk_7" | "gpio_lab") => {
    if (preset === "pa_sawit") {
      setNodes([
        { id: "rpi-main", tipe: "raspberry_pi_4b", label: "Raspberry Pi 4 Model B", x: 18, y: 24 },
        { id: "rpi-cam", tipe: "raspi_cam_module3", label: "Pi Camera Module 3", x: 280, y: 24 },
        { id: "rpi-tft", tipe: "lcd_tft_touch_50", label: "LCD Touch 5.0\" HD", x: 280, y: 185 },
      ]);
      setWires([
        { id: "rw-1", dariId: "rpi-main", pinAsal: "CSI0", keId: "rpi-cam", pinTujuan: "CSI_RIBBON", warna: "#f97316" },
        { id: "rw-2", dariId: "rpi-main", pinAsal: "HDMI0", keId: "rpi-tft", pinTujuan: "HDMI_IN", warna: "#22c55e" },
        { id: "rw-3", dariId: "rpi-main", pinAsal: "GPIO11", keId: "rpi-tft", pinTujuan: "TOUCH_SPI", warna: "#eab308" },
      ]);
      tambahLog("[PRESET] Proposal PA Bibit Sawit dimuat (Raspi 4B + Pi Cam 3 + LCD 5.0\").");
    } else if (preset === "kiosk_7") {
      setNodes([
        { id: "rpi-main", tipe: "raspberry_pi_sbc", label: "Raspberry Pi 5 (8GB)", x: 18, y: 24 },
        { id: "rpi-cam", tipe: "raspi_cam_module3", label: "Pi Camera Module 3", x: 275, y: 16 },
        { id: "rpi-tft", tipe: "lcd_tft_touch_70", label: "LCD HDMI Touch 7.0\"", x: 275, y: 160 },
      ]);
      setWires([
        { id: "rw-1", dariId: "rpi-main", pinAsal: "CSI0", keId: "rpi-cam", pinTujuan: "CSI_RIBBON", warna: "#f97316" },
        { id: "rw-2", dariId: "rpi-main", pinAsal: "HDMI0", keId: "rpi-tft", pinTujuan: "HDMI_IN", warna: "#22c55e" },
      ]);
      setLcdFontScale(1.2);
      tambahLog("[PRESET] Kiosk Monitor Besar 7.0\" dimuat (Raspi 5 + LCD 7.0\" + Font 120%).");
    } else {
      setNodes([
        { id: "rpi-main", tipe: "raspberry_pi_sbc", label: "Raspberry Pi 5 (8GB)", x: 18, y: 24 },
        { id: "rpi-led", tipe: "raspi_led", label: "LED Merah #1", x: 300, y: 35 },
        { id: "rpi-buz", tipe: "raspi_buzzer", label: "Buzzer #1", x: 300, y: 145 },
        { id: "rpi-rel", tipe: "raspi_relay", label: "Relay 5V #1", x: 300, y: 255 },
      ]);
      setWires([
        { id: "rw-1", dariId: "rpi-main", pinAsal: "GPIO17", keId: "rpi-led", pinTujuan: "ANODA", warna: "#ef4444" },
        { id: "rw-2", dariId: "rpi-main", pinAsal: "GPIO27", keId: "rpi-buz", pinTujuan: "SIG", warna: "#eab308" },
        { id: "rw-3", dariId: "rpi-main", pinAsal: "GPIO18", keId: "rpi-rel", pinTujuan: "IN", warna: "#38bdf8" },
      ]);
      setFileAktif("gpio_control.py");
      tambahLog("[PRESET] Lab 40-Pin GPIO dimuat (GPIO17->LED, GPIO27->Buzzer, GPIO18->Relay).");
    }
  };

  const jalankanKodePython = async (kode: string, namaFile: string) => {
    setSedangJalan(true);
    tambahLog(`pi@raspberrypi:~ $ python3 ${namaFile}`);

    setVfs((prev) => ({
      ...prev,
      files: { ...prev.files, [`/home/pi/${namaFile}`]: kode },
    }));

    const ok = await jalankanPythonNyata(
      kode,
      {
        gpioState,
        raspiConfig,
        persenHijau,
        persenKering,
        jumlahPelepah,
        kodeBibit,
        onGpioWrite: (pinBcm, isHigh) => {
          setGpioState((prev) => ({ ...prev, [pinBcm]: isHigh }));
        },
        onPrint: (teks) => tambahLog(teks),
        onCaptureFile: (path) => {
          setVfs((prev) => ({
            ...prev,
            files: { ...prev.files, [path]: `[Captured Image ${kodeBibit}]` },
          }));
        },
      },
      setPyodideStatus
    );

    if (ok && kode.includes("hitung_rule_based_scoring")) {
      tambahLog(
        `[QC SAWIT] ${kodeBibit} | Hijau:${persenHijau}% (S:${hasil.sWarna}) | Kering:${persenKering}% (S:${hasil.sFisik}) | Pelepah:${jumlahPelepah} (S:${hasil.sPelepah}) => SKOR ${hasil.sAkhir} (${hasil.kategori})`
      );
    }
  };

  const handleExecTerminal = (cmd: string) => {
    tambahLog(`pi@raspberrypi:${vfs.cwd === "/home/pi" ? "~" : vfs.cwd} $ ${cmd}`);
    const aktif = Object.entries(gpioState).filter(([, val]) => val).map(([k]) => k);
    const res = eksekusiPerintahBash(cmd, vfs, {
      gpioAktif: aktif,
      cpuTemp: sedangJalan ? 48.6 : 41.2,
      cameraAktif: raspiConfig.camera,
    });
    setVfs(res.fsBaru);
    res.output.forEach((line) => tambahLog(line));

    if (res.aksiKhusus?.tipe === "CLEAR") {
      setLogTerminal(["pi@raspberrypi:~ $ "]);
    } else if (res.aksiKhusus?.tipe === "RASPI_CONFIG") {
      setBukaConfig(true);
    } else if (res.aksiKhusus?.tipe === "REBOOT") {
      setSedangBoot(true);
    } else if (res.aksiKhusus?.tipe === "RUN_PYTHON") {
      jalankanKodePython(res.aksiKhusus.kode, res.aksiKhusus.namaFile);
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

      {/* BAR PRESET PROYEK 1-KLIK & KONTROL UKURAN FONT LCD */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900/90 border border-slate-800 rounded-2xl px-3 py-2 text-[11px]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-slate-400 font-bold">Preset Cepat:</span>
          <button type="button" onClick={() => muatPresetRaspi("pa_sawit")} className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/40 font-bold cursor-pointer">
            🌴 PA Sawit (LCD 5&quot;)
          </button>
          <button type="button" onClick={() => muatPresetRaspi("kiosk_7")} className="px-2.5 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500 text-sky-300 hover:text-slate-950 border border-sky-500/40 font-bold cursor-pointer">
            🖥️ Kiosk Monitor 7&quot;
          </button>
          <button type="button" onClick={() => muatPresetRaspi("gpio_lab")} className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/40 font-bold cursor-pointer">
            ⚡ Lab 40-Pin GPIO
          </button>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1">
          <span className="text-slate-400 font-bold">Font LCD:</span>
          <button type="button" onClick={() => setLcdFontScale((s) => Math.max(0.8, Math.round((s - 0.1) * 10) / 10))} className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-white font-black cursor-pointer">
            A-
          </button>
          <span className="font-mono font-bold text-amber-300 w-10 text-center">
            {Math.round(lcdFontScale * 100)}%
          </span>
          <button type="button" onClick={() => setLcdFontScale((s) => Math.min(1.5, Math.round((s + 0.1) * 10) / 10))} className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-white font-black cursor-pointer">
            A+
          </button>
        </div>
      </div>

      {/* BARIS 1: GUDANG KOMPONEN + KANVAS RANGKAIAN + PANEL PARAMETER CITRA */}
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
            fontScale={lcdFontScale}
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
        cwd={vfs.cwd}
        pyodideStatus={pyodideStatus}
        sedangBoot={sedangBoot}
        onSelesaiBoot={() => {
          setSedangBoot(false);
          tambahLog("[BOOT] Raspberry Pi OS siap digunakan.");
        }}
        bukaConfig={bukaConfig}
        setBukaConfig={setBukaConfig}
        raspiConfig={raspiConfig}
        onUbahRaspiConfig={(cfg) => {
          setRaspiConfig(cfg);
          tambahLog(`[raspi-config] Camera:${cfg.camera ? "ON" : "OFF"}, SPI:${cfg.spi ? "ON" : "OFF"}, I2C:${cfg.i2c ? "ON" : "OFF"}`);
        }}
        onReboot={() => setSedangBoot(true)}
      />
    </div>
  );
};