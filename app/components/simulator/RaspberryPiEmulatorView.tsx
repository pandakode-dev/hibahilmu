"use client";

import React, { useRef, useState } from "react";
import {
  Camera,
  Code2,
  Cpu,
  Play,
  RefreshCw,
  Sliders,
  Square,
  Terminal,
  Upload,
} from "lucide-react";
import { hitungRuleBasedBibitSawit } from "./raspiVisionConfig";
import { VisualRaspiVisionHardware } from "./RaspiVisionHardwareVisuals";
import { FullscreenAndScreenshotControls } from "./CanvasFullscreenAndScreenshotBar";

type ModeRaspi = "sawit_qc" | "gpio_lab" | "vision_ml";

const GPIO_PIN_LIST = [
  { pin: 3, nama: "GPIO2 (SDA)" },
  { pin: 5, nama: "GPIO3 (SCL)" },
  { pin: 7, nama: "GPIO4" },
  { pin: 11, nama: "GPIO17" },
  { pin: 12, nama: "GPIO18 (PWM)" },
  { pin: 13, nama: "GPIO27" },
  { pin: 15, nama: "GPIO22" },
  { pin: 16, nama: "GPIO23" },
  { pin: 18, nama: "GPIO24" },
  { pin: 22, nama: "GPIO25" },
  { pin: 29, nama: "GPIO5" },
  { pin: 31, nama: "GPIO6" },
  { pin: 32, nama: "GPIO12 (PWM0)" },
  { pin: 33, nama: "GPIO13 (PWM1)" },
  { pin: 36, nama: "GPIO16" },
  { pin: 37, nama: "GPIO26" },
];

const KODE_PYTHON_DEFAULT: Record<ModeRaspi, string> = {
  sawit_qc: `# PROYEK PA: QUALITY CHECK BIBIT KELAPA SAWIT (RASPBERRY PI OS - PYTHON 3)
import cv2
import numpy as np
import datetime
from picamera2 import Picamera2

ACUAN_PELEPAH = 6

def hitung_rule_based_scoring(persen_hijau, persen_kering, jumlah_pelepah):
    s_warna = 100 if persen_hijau >= 80 else (70 if persen_hijau >= 60 else 40)
    s_fisik = 100 if persen_kering <= 5 else (70 if persen_kering <= 15 else 40)
    s_pelepah = 100 if jumlah_pelepah >= ACUAN_PELEPAH else (70 if jumlah_pelepah == ACUAN_PELEPAH - 1 else 40)

    s_daun = 0.5 * s_warna + 0.5 * s_fisik
    s_akhir = round(0.6 * s_daun + 0.4 * s_pelepah, 1)
    kategori = "BAIK" if s_akhir >= 80 else ("SEDANG" if s_akhir >= 60 else "BURUK")
    return s_akhir, kategori

print("=== Raspberry Pi 5 + OpenCV HSV + Rule-Based Scoring Ready ===")`,

  gpio_lab: `# LATIHAN 40-PIN GPIO RASPBERRY PI 5 (PYTHON 3 - gpiozero / RPi.GPIO)
import RPi.GPIO as GPIO
import time

GPIO.setmode(GPIO.BCM)
GPIO.setup(17, GPIO.OUT)
GPIO.setup(18, GPIO.OUT)

GPIO.output(17, GPIO.HIGH)
print("GPIO17 (Pin 11) -> HIGH (3.3V)")`,

  vision_ml: `# COMPUTER VISION & MACHINE LEARNING INFERENCE (OpenCV + TFLite)
import cv2
import numpy as np

print("Memuat model klasifikasi daun kelapa sawit (TFLite)...")
print("Kamera CSI0 & USB3 aktif -> siap melakukan inferensi real-time!")`,
};

export const RaspberryPiEmulatorView: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [mode, setMode] = useState<ModeRaspi>("sawit_qc");
  const [sedangJalan, setSedangJalan] = useState<boolean>(true);
  const [persenHijau, setPersenHijau] = useState<number>(85);
  const [persenKering, setPersenKering] = useState<number>(3);
  const [jumlahPelepah, setJumlahPelepah] = useState<number>(7);
  const [kodeBibit, setKodeBibit] = useState<string>("B001");
  const [previewFoto, setPreviewFoto] = useState<string | null>(null);

  const [gpioStatus, setGpioStatus] = useState<Record<number, boolean>>({
    11: true,
    12: false,
    13: false,
  });

  const [kodePython, setKodePython] = useState<string>(KODE_PYTHON_DEFAULT.sawit_qc);
  const [logTerminal, setLogTerminal] = useState<string[]>([
    "pi@raspberrypi:~ $ python3 main_qc_sawit.py",
    "[OK] Raspberry Pi OS (64-bit) aktif | Python 3.11 + OpenCV 4.9 + SQLite3",
    "[OK] Pi Camera Module 3 (CSI0) & USB Webcam HD (USB3) terhubung.",
    "[QC SAWIT] B001 | Hijau: 85% | Kering: 3% | Pelepah: 7 -> Skor: 100 (BAIK)",
  ]);

  const hasil = hitungRuleBasedBibitSawit(persenHijau, persenKering, jumlahPelepah, 6);

  const tambahLog = (baris: string) => {
    const jam = new Date().toLocaleTimeString("id-ID", { hour12: false });
    setLogTerminal((prev) => [...prev.slice(-18), `[${jam}] ${baris}`]);
  };

  const handleGantiMode = (modeBaru: ModeRaspi) => {
    setMode(modeBaru);
    setKodePython(KODE_PYTHON_DEFAULT[modeBaru]);
    tambahLog(`Beralih ke mode: ${modeBaru.toUpperCase()}`);
  };

  const handleRunPython = () => {
    setSedangJalan(true);
    if (mode === "sawit_qc") {
      tambahLog(
        `[QC SAWIT] ${kodeBibit} | Hijau: ${persenHijau}% (S:${hasil.sWarna}) | Kering: ${persenKering}% (S:${hasil.sFisik}) | Pelepah: ${jumlahPelepah} (S:${hasil.sPelepah}) -> Skor Akhir: ${hasil.sAkhir} (${hasil.kategori})`
      );
      tambahLog(`[SQLite3] Data ${kodeBibit} tersimpan & dikirim ke Flask Web Dashboard.`);
    } else if (mode === "gpio_lab") {
      const aktif = GPIO_PIN_LIST.filter((p) => gpioStatus[p.pin]).map((p) => p.nama);
      tambahLog(`[GPIO] Pin HIGH aktif: ${aktif.length > 0 ? aktif.join(", ") : "Tidak ada"}`);
    } else {
      tambahLog(
        `[VISION ML] Inferensi citra selesai -> Hijau: ${persenHijau}%, Kering: ${persenKering}% | Prediksi: ${hasil.kategori}`
      );
    }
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
        const pixels = ctx.getImageData(0, 0, 160, 120).data;

        let hijau = 0;
        let kering = 0;
        let totalDaun = 0;

        for (let i = 0; i < pixels.length; i += 4) {
          const r = pixels[i] / 255;
          const g = pixels[i + 1] / 255;
          const b = pixels[i + 2] / 255;
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const d = max - min;
          const s = max === 0 ? 0 : d / max;
          const v = max;

          let h = 0;
          if (d !== 0) {
            if (max === r) h = ((g - b) / d) % 6;
            else if (max === g) h = (b - r) / d + 2;
            else h = (r - g) / d + 4;
            h = Math.round(h * 60);
            if (h < 0) h += 360;
          }

          if (s > 0.18 && v > 0.12) {
            if (h >= 65 && h <= 165) {
              hijau++;
              totalDaun++;
            } else if (h >= 15 && h < 65) {
              kering++;
              totalDaun++;
            }
          }
        }

        if (totalDaun > 0) {
          const pHijau = Math.round((hijau / totalDaun) * 100);
          const pKering = Math.min(50, Math.round((kering / totalDaun) * 100));
          setPersenHijau(pHijau);
          setPersenKering(pKering);
          tambahLog(
            `[OpenCV HSV Browser] Foto "${file.name}" dianalisis -> Hijau: ${pHijau}%, Kuning/Kering: ${pKering}%`
          );
        } else {
          tambahLog(`[OpenCV HSV] Tidak terdeteksi piksel daun dominan pada "${file.name}".`);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const semuaNodesSimulasi = [
    { tipe: "raspi_cam_module3", nilaiSensor: persenHijau },
    { tipe: "usb_webcam_hd", nilaiSensor: persenKering },
    { tipe: "lcd_tft_touch_35", nilaiSensor: jumlahPelepah },
  ];

  return (
    <div className="bg-slate-950 border border-emerald-500/30 rounded-3xl p-4 sm:p-5 space-y-4 text-white">
      <div className="flex flex-wrap justify-between items-center gap-3 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-2xl bg-rose-600/20 border border-rose-500/40 text-rose-400">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-black text-base sm:text-lg text-white">
              🍓 Raspberry Pi 5 Emulator (Python 3 • 40-Pin GPIO • OpenCV HSV)
            </h2>
            <p className="text-xs text-slate-400">
              Lingkungan khusus Linux SBC terpisah dari ESP32/Arduino — langsung aktif tanpa error 0 MCU.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRunPython}
            className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer shadow"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> Run Python 3
          </button>
          <button
            type="button"
            onClick={() => {
              setSedangJalan(false);
              tambahLog("[STOP] Eksekusi skrip Python dihentikan.");
            }}
            className="px-3 py-2 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/40 font-black text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Square className="w-3.5 h-3.5" /> Stop
          </button>
          <FullscreenAndScreenshotControls
            fullscreenRef={stageRef}
            namaFilePrefix="raspberry_pi_emulator"
            labelArea="Raspi Emulator"
            warnaLatarScreenshot="#020617"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: "sawit_qc", label: "🌴 Proyek PA: QC Bibit Kelapa Sawit (Rule-Based Scoring)" },
          { id: "gpio_lab", label: "⚡ Latihan 40-Pin GPIO (RPi.GPIO)" },
          { id: "vision_ml", label: "📷 Computer Vision & Machine Learning" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => handleGantiMode(tab.id as ModeRaspi)}
            className={`px-3.5 py-2 rounded-xl font-black text-xs cursor-pointer border transition ${
              mode === tab.id
                ? "bg-emerald-500 text-slate-950 border-white"
                : "bg-slate-900 text-slate-300 border-slate-700 hover:border-emerald-400"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div ref={stageRef} className="grid grid-cols-1 xl:grid-cols-12 gap-4 bg-slate-950 rounded-2xl p-2">
        <div className="xl:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-4">
          <div className="flex justify-between items-center text-xs">
            <span className="font-black text-emerald-400 uppercase tracking-wide">
              Meja Hardware Raspberry Pi 5 (Status: {sedangJalan ? "● RUNNING" : "○ STANDBY"})
            </span>
            <span className="px-2 py-0.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-[10px] font-bold">
              CSI0 • USB3 • HDMI0 • 40-PIN WIRED
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div className="bg-slate-950/90 border border-emerald-500/40 rounded-2xl p-3 flex flex-col items-center">
              <div className="w-44 h-60">
                <VisualRaspiVisionHardware
                  tipe="raspberry_pi_sbc"
                  nyala={sedangJalan}
                  ukuran="kanvas"
                />
              </div>
              <span className="text-[11px] font-mono font-bold text-emerald-300 mt-1">
                Raspberry Pi 5 SBC (40-Pin)
              </span>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-2 flex flex-col items-center">
                  <div className="w-32 h-24">
                    <VisualRaspiVisionHardware
                      tipe="raspi_cam_module3"
                      nilaiSensor={persenHijau}
                      nyala={sedangJalan}
                      ukuran="kanvas"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-amber-300">Pi Camera 3 (CSI0)</span>
                </div>

                <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-2 flex flex-col items-center">
                  <div className="w-32 h-24">
                    <VisualRaspiVisionHardware
                      tipe="usb_webcam_hd"
                      nilaiSensor={persenKering}
                      nyala={sedangJalan}
                      ukuran="kanvas"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-sky-300">USB Webcam (USB3)</span>
                </div>
              </div>

              <div className="bg-slate-950/90 border border-sky-500/40 rounded-2xl p-2.5 flex flex-col items-center">
                <div className="w-full max-w-[270px] h-40">
                  <VisualRaspiVisionHardware
                    tipe="lcd_tft_touch_35"
                    nilaiSensor={jumlahPelepah}
                    nyala={sedangJalan}
                    ukuran="kanvas"
                    semuaNodes={semuaNodesSimulasi}
                  />
                </div>
                <span className="text-[10px] font-bold text-sky-300 mt-1">
                  LCD TFT Touchscreen 3.5&quot; (Live Output)
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="xl:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-4">
          {mode !== "gpio_lab" ? (
            <>
              <div className="flex items-center justify-between">
                <span className="font-black text-xs text-amber-300 uppercase flex items-center gap-1.5">
                  <Sliders className="w-4 h-4" /> Parameter Citra &amp; Rule-Based Scoring
                </span>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-2.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" /> Uji Foto Daun
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleUploadFotoDaun}
                  className="hidden"
                />
              </div>

              {previewFoto && (
                <div className="flex items-center gap-3 bg-slate-950 border border-slate-800 rounded-xl p-2">
                  <img
                    src={previewFoto}
                    alt="Preview Daun"
                    className="w-16 h-12 object-cover rounded-lg border border-slate-700"
                  />
                  <div className="text-[11px] text-slate-300">
                    <div className="font-bold text-emerald-300 flex items-center gap-1">
                      <Camera className="w-3 h-3" /> Analisis HSV Foto Aktif
                    </div>
                    Hijau: <b>{persenHijau}%</b> | Kering: <b>{persenKering}%</b>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-2 text-xs">
                <label className="text-slate-400 font-bold whitespace-nowrap">Kode Bibit:</label>
                <input
                  type="text"
                  value={kodeBibit}
                  onChange={(e) => setKodeBibit(e.target.value)}
                  className="flex-1 px-2.5 py-1.5 rounded-xl bg-slate-950 border border-slate-700 font-mono font-bold text-emerald-300"
                />
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between font-bold">
                  <span className="text-emerald-300">1. Warna Hijau Daun (HSV)</span>
                  <span className="font-mono text-amber-300">{persenHijau}% (Skor: {hasil.sWarna})</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={persenHijau}
                  onChange={(e) => setPersenHijau(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between font-bold">
                  <span className="text-rose-300">2. Daun Kering / Rusak (HSV)</span>
                  <span className="font-mono text-amber-300">{persenKering}% (Skor: {hasil.sFisik})</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={50}
                  value={persenKering}
                  onChange={(e) => setPersenKering(Number(e.target.value))}
                  className="w-full accent-rose-400 cursor-pointer"
                />
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between font-bold">
                  <span className="text-sky-300">3. Jumlah Pelepah (Acuan: 6)</span>
                  <span className="font-mono text-amber-300">{jumlahPelepah} pelepah (Skor: {hasil.sPelepah})</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={12}
                  value={jumlahPelepah}
                  onChange={(e) => setJumlahPelepah(Number(e.target.value))}
                  className="w-full accent-sky-400 cursor-pointer"
                />
              </div>

              <div className="bg-slate-950 border border-emerald-500/40 rounded-2xl p-3 flex justify-between items-center">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold">
                    Skor Akhir (0.6×Daun + 0.4×Pelepah)
                  </div>
                  <div className="text-2xl font-mono font-black text-white">
                    {hasil.sAkhir}{" "}
                    <span className="text-xs text-slate-400">/ 100</span>
                  </div>
                </div>
                <span
                  className={`px-3.5 py-1.5 rounded-xl font-black text-sm ${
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
            </>
          ) : (
            <div className="space-y-3">
              <div className="font-black text-xs text-emerald-400 uppercase">
                ⚡ Kontrol Pin GPIO Interaktif (Klik untuk HIGH / LOW)
              </div>
              <div className="grid grid-cols-2 gap-2 max-h-[290px] overflow-y-auto pr-1">
                {GPIO_PIN_LIST.map((item) => {
                  const aktif = Boolean(gpioStatus[item.pin]);
                  return (
                    <button
                      key={item.pin}
                      type="button"
                      onClick={() => {
                        const baru = !aktif;
                        setGpioStatus((prev) => ({ ...prev, [item.pin]: baru }));
                        tambahLog(
                          `[GPIO] Pin ${item.pin} (${item.nama}) -> ${baru ? "HIGH (3.3V)" : "LOW (0V)"}`
                        );
                      }}
                      className={`p-2 rounded-xl border text-left font-mono text-[11px] flex justify-between items-center cursor-pointer transition ${
                        aktif
                          ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"
                      }`}
                    >
                      <span>
                        <b>#{item.pin}</b> {item.nama}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9px] font-black ${
                          aktif ? "bg-emerald-400 text-slate-950" : "bg-slate-800 text-slate-400"
                        }`}
                      >
                        {aktif ? "HIGH" : "LOW"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 space-y-2">
          <div className="flex justify-between items-center text-xs font-bold text-sky-300">
            <span className="flex items-center gap-1.5">
              <Code2 className="w-4 h-4" /> Editor Python 3 (Raspberry Pi OS)
            </span>
            <button
              type="button"
              onClick={() => setKodePython(KODE_PYTHON_DEFAULT[mode])}
              className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" /> Reset Kode
            </button>
          </div>
          <textarea
            value={kodePython}
            onChange={(e) => setKodePython(e.target.value)}
            rows={9}
            spellCheck={false}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-xs text-emerald-300 focus:outline-none focus:border-emerald-400"
          />
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 space-y-2">
          <div className="flex justify-between items-center text-xs font-bold text-amber-300">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-4 h-4" /> Terminal Linux (pi@raspberrypi)
            </span>
            <button
              type="button"
              onClick={() => setLogTerminal(["pi@raspberrypi:~ $ clear"])}
              className="text-[10px] text-slate-400 hover:text-white cursor-pointer"
            >
              Clear
            </button>
          </div>
          <div className="bg-black border border-slate-800 rounded-xl p-3 h-[196px] overflow-y-auto font-mono text-[11px] text-emerald-400 space-y-1">
            {logTerminal.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};