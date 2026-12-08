"use client";

import React, { useState } from "react";
import {
  Code2,
  Globe,
  Play,
  Save,
  Square,
  Terminal,
  Wifi,
} from "lucide-react";
import { hitungRuleBasedBibitSawit } from "./raspiVisionConfig";
import { RaspiInterfaceConfig } from "./raspiPyodideEngine";
import { RaspiBootOverlay, RaspiConfigModal } from "./RaspiBootAndConfigModal";

export interface RiwayatSawitDb {
  id: number;
  kode: string;
  waktu: string;
  hijau: number;
  kering: number;
  pelepah: number;
  skor: number;
  kategori: "BAIK" | "SEDANG" | "BURUK";
}

type AppOs = "thonny" | "terminal" | "chromium";

export const FILE_PYTHON_DEFAULTS: Record<string, string> = {
  "main_qc_sawit.py": `# Raspberry Pi OS (Bookworm) - Python 3 + OpenCV + Rule-Based Scoring
import cv2
import numpy as np
import sqlite3
import RPi.GPIO as GPIO

ACUAN_PELEPAH = 6
GPIO.setmode(GPIO.BCM)
GPIO.setup(17, GPIO.OUT)  # LED Indikator Kualitas

def hitung_rule_based_scoring(persen_hijau, persen_kering, jumlah_pelepah):
    s_warna = 100 if persen_hijau >= 80 else (70 if persen_hijau >= 60 else 40)
    s_fisik = 100 if persen_kering <= 5 else (70 if persen_kering <= 15 else 40)
    s_pelepah = 100 if jumlah_pelepah >= ACUAN_PELEPAH else (70 if jumlah_pelepah == ACUAN_PELEPAH - 1 else 40)
    s_daun = 0.5 * s_warna + 0.5 * s_fisik
    s_akhir = round(0.6 * s_daun + 0.4 * s_pelepah, 1)
    kategori = "BAIK" if s_akhir >= 80 else ("SEDANG" if s_akhir >= 60 else "BURUK")
    return s_akhir, kategori

# Nyalakan GPIO17 (Pin 11) jika sistem aktif
GPIO.output(17, GPIO.HIGH)
print("Menjalankan Quality Check Bibit Kelapa Sawit...")`,

  "gpio_control.py": `# Latihan Kontrol 40-Pin GPIO Raspberry Pi 5 (Python 3)
import RPi.GPIO as GPIO

GPIO.setmode(GPIO.BCM)
GPIO.setup(17, GPIO.OUT)
GPIO.setup(27, GPIO.OUT)
GPIO.setup(18, GPIO.OUT)

# Ubah HIGH / LOW lalu klik Run (F5) untuk melihat LED/Buzzer/Relay di kanvas!
GPIO.output(17, GPIO.HIGH)
GPIO.output(27, GPIO.HIGH)
GPIO.output(18, GPIO.LOW)
print("GPIO17=HIGH, GPIO27=HIGH, GPIO18=LOW berhasil dieksekusi!")`,
};

export const RaspiOsDesktopWindow: React.FC<{
  sedangJalan: boolean;
  fileAktif: string;
  setFileAktif: (nama: string) => void;
  filesPython: Record<string, string>;
  setFilesPython: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  onRunPython: (kode: string, namaFile: string) => void;
  onStopPython: () => void;
  logTerminal: string[];
  onExecTerminal: (cmd: string) => void;
  kodeBibit: string;
  persenHijau: number;
  persenKering: number;
  jumlahPelepah: number;
  riwayatDb: RiwayatSawitDb[];
  onSimpanPemeriksaan: () => void;
  cwd?: string;
  pyodideStatus?: string;
  sedangBoot?: boolean;
  onSelesaiBoot?: () => void;
  bukaConfig?: boolean;
  setBukaConfig?: (v: boolean) => void;
  raspiConfig?: RaspiInterfaceConfig;
  onUbahRaspiConfig?: (cfg: RaspiInterfaceConfig) => void;
  onReboot?: () => void;
}> = ({
  sedangJalan,
  fileAktif,
  setFileAktif,
  filesPython,
  setFilesPython,
  onRunPython,
  onStopPython,
  logTerminal,
  onExecTerminal,
  kodeBibit,
  persenHijau,
  persenKering,
  jumlahPelepah,
  riwayatDb,
  onSimpanPemeriksaan,
  cwd = "/home/pi",
  pyodideStatus = "Python 3.12",
  sedangBoot = false,
  onSelesaiBoot,
  bukaConfig = false,
  setBukaConfig,
  raspiConfig = { camera: true, spi: true, i2c: true, ssh: true },
  onUbahRaspiConfig,
  onReboot,
}) => {
  const [appAktif, setAppAktif] = useState<AppOs>("thonny");
  const [inputCmd, setInputCmd] = useState<string>("");

  const hasil = hitungRuleBasedBibitSawit(persenHijau, persenKering, jumlahPelepah, 6);

  const handleSubmitCmd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCmd.trim()) return;
    onExecTerminal(inputCmd.trim());
    setInputCmd("");
  };

  return (
    <div className="relative bg-[#0b1322] border-2 border-slate-700 rounded-2xl overflow-hidden flex flex-col shadow-2xl">
      <RaspiBootOverlay aktif={sedangBoot} onSelesai={() => onSelesaiBoot?.()} />
      <RaspiConfigModal buka={bukaConfig} config={raspiConfig} onUbah={(cfg) => onUbahRaspiConfig?.(cfg)} onTutup={() => setBukaConfig?.(false)} />
      {/* TASKBAR RASPBERRY PI OS (BOOKWORM) */}
      <div className="bg-slate-900 border-b border-slate-700 px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="px-2 py-1 rounded-lg bg-rose-600 text-white font-black text-[10px]">
            🍓 Raspberry Pi OS
          </span>

          <button
            type="button"
            onClick={() => setAppAktif("thonny")}
            className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 cursor-pointer transition ${
              appAktif === "thonny"
                ? "bg-sky-500 text-slate-950"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <Code2 className="w-3.5 h-3.5" /> Thonny Python IDE
          </button>

          <button
            type="button"
            onClick={() => setAppAktif("terminal")}
            className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 cursor-pointer transition ${
              appAktif === "terminal"
                ? "bg-emerald-500 text-slate-950"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <Terminal className="w-3.5 h-3.5" /> LXTerminal
          </button>

          <button
            type="button"
            onClick={() => setAppAktif("chromium")}
            className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 cursor-pointer transition ${
              appAktif === "chromium"
                ? "bg-amber-400 text-slate-950"
                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <Globe className="w-3.5 h-3.5" /> Chromium (Flask Dashboard)
          </button>
        </div>

        <div className="flex items-center gap-2.5 text-[10px] font-mono text-slate-300">
          <span className="flex items-center gap-1 text-emerald-400">
            <Wifi className="w-3 h-3" /> wlan0
          </span>
          <span className="px-1.5 py-0.5 rounded bg-slate-800 text-sky-300">{pyodideStatus}</span>
          <button type="button" onClick={() => setBukaConfig?.(true)} className="px-2 py-0.5 rounded bg-blue-700 hover:bg-blue-600 text-white font-bold cursor-pointer">raspi-config</button>
          <button type="button" onClick={() => onReboot?.()} className="px-2 py-0.5 rounded bg-slate-800 hover:bg-rose-600 text-slate-200 font-bold cursor-pointer">Reboot</button>
          <span className={sedangJalan ? "text-emerald-400 font-bold" : "text-slate-500"}>
            {sedangJalan ? "● RUNNING" : "○ IDLE"}
          </span>
        </div>
      </div>

      {/* ISI JENDELA APLIKASI OS */}
      <div className="p-3 min-h-[340px] flex flex-col">
        {/* APP 1: THONNY PYTHON IDE */}
        {appAktif === "thonny" && (
          <div className="flex-1 flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900/90 border border-slate-800 rounded-xl p-1.5">
              <div className="flex items-center gap-1">
                {Object.keys(filesPython).map((nama) => (
                  <button
                    key={nama}
                    type="button"
                    onClick={() => setFileAktif(nama)}
                    className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold cursor-pointer ${
                      fileAktif === nama
                        ? "bg-slate-800 text-sky-300 border border-sky-500/40"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {nama}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onRunPython(filesPython[fileAktif] || "", fileAktif)}
                  className="px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-[11px] flex items-center gap-1 cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current" /> Run (F5)
                </button>
                <button
                  type="button"
                  onClick={onStopPython}
                  className="px-2.5 py-1 rounded-lg bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/40 font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                >
                  <Square className="w-3 h-3" /> Stop
                </button>
              </div>
            </div>

            <textarea
              value={filesPython[fileAktif] || ""}
              onChange={(e) =>
                setFilesPython((prev) => ({ ...prev, [fileAktif]: e.target.value }))
              }
              spellCheck={false}
              rows={10}
              className="w-full flex-1 bg-[#050a14] border border-slate-800 rounded-xl p-3 font-mono text-xs text-emerald-300 focus:outline-none focus:border-sky-400 leading-relaxed"
            />

            {/* Shell Output Ringkas di Bawah Editor */}
            <div className="bg-black border border-slate-800 rounded-xl p-2 h-[78px] overflow-y-auto font-mono text-[10px] text-amber-300 space-y-0.5">
              {logTerminal.slice(-4).map((l, i) => (
                <div key={i}>{l}</div>
              ))}
            </div>
          </div>
        )}

        {/* APP 2: LXTERMINAL (INTERAKTIF BISA KETIK PERINTAH LINUX) */}
        {appAktif === "terminal" && (
          <div className="flex-1 flex flex-col bg-black border border-slate-800 rounded-xl p-3 font-mono text-xs">
            <div className="flex-1 max-h-[260px] overflow-y-auto space-y-1 text-emerald-400">
              {logTerminal.map((line, i) => (
                <div key={i} className="whitespace-pre-wrap">{line}</div>
              ))}
            </div>
            <form onSubmit={handleSubmitCmd} className="mt-2 pt-2 border-t border-slate-800 flex items-center gap-2">
              <span className="text-sky-400 font-bold shrink-0">pi@raspberrypi:{cwd === "/home/pi" ? "~" : cwd} $</span>
              <input
                type="text"
                value={inputCmd}
                onChange={(e) => setInputCmd(e.target.value)}
                placeholder="Ketik: help, ls, python3 main_qc_sawit.py, pinout, vcgencmd measure_temp..."
                className="flex-1 bg-transparent text-white focus:outline-none text-xs"
              />
            </form>
          </div>
        )}

        {/* APP 3: CHROMIUM BROWSER (FLASK WEB DASHBOARD + SQLITE3) */}
        {appAktif === "chromium" && (
          <div className="flex-1 flex flex-col gap-3 bg-slate-950 border border-slate-800 rounded-xl p-3">
            {/* Address Bar */}
            <div className="flex items-center justify-between gap-2 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-[11px] font-mono">
              <span className="text-emerald-400">http://127.0.0.1:5000/dashboard-sawit</span>
              <button
                type="button"
                onClick={onSimpanPemeriksaan}
                className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-[10px] flex items-center gap-1 cursor-pointer"
              >
                <Save className="w-3 h-3" /> Simpan ke SQLite3
              </button>
            </div>

            {/* Ringkasan Hasil Terbaru */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-2.5">
                <div className="text-[10px] text-slate-400">Bibit Aktif</div>
                <div className="font-mono font-black text-sky-300">{kodeBibit}</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-2.5">
                <div className="text-[10px] text-slate-400">Hijau / Kering</div>
                <div className="font-mono font-black text-emerald-300">
                  {persenHijau}% / {persenKering}%
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-2.5">
                <div className="text-[10px] text-slate-400">Pelepah</div>
                <div className="font-mono font-black text-amber-300">{jumlahPelepah} (Acuan 6)</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-2.5">
                <div className="text-[10px] text-slate-400">Skor Akhir</div>
                <div className="font-mono font-black text-white">
                  {hasil.sAkhir}{" "}
                  <span
                    className={
                      hasil.kategori === "BAIK"
                        ? "text-emerald-400"
                        : hasil.kategori === "SEDANG"
                        ? "text-amber-400"
                        : "text-rose-400"
                    }
                  >
                    ({hasil.kategori})
                  </span>
                </div>
              </div>
            </div>

            {/* Tabel Riwayat Database SQLite3 */}
            <div className="overflow-auto max-h-[165px] border border-slate-800 rounded-xl">
              <table className="w-full text-[11px] font-mono text-left">
                <thead className="bg-slate-900 text-slate-400">
                  <tr>
                    <th className="p-2">Waktu</th>
                    <th className="p-2">Kode</th>
                    <th className="p-2">Hijau</th>
                    <th className="p-2">Kering</th>
                    <th className="p-2">Pelepah</th>
                    <th className="p-2">Skor</th>
                    <th className="p-2">Kategori</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-200">
                  {riwayatDb.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-900/60">
                      <td className="p-2 text-slate-400">{row.waktu}</td>
                      <td className="p-2 font-bold text-sky-300">{row.kode}</td>
                      <td className="p-2">{row.hijau}%</td>
                      <td className="p-2">{row.kering}%</td>
                      <td className="p-2">{row.pelepah}</td>
                      <td className="p-2 font-bold">{row.skor}</td>
                      <td className="p-2">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[9px] font-black ${
                            row.kategori === "BAIK"
                              ? "bg-emerald-500 text-slate-950"
                              : row.kategori === "SEDANG"
                              ? "bg-amber-400 text-slate-950"
                              : "bg-rose-500 text-white"
                          }`}
                        >
                          {row.kategori}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};