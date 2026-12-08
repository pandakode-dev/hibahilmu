"use client";

import React, { useEffect, useState } from "react";
import { Check, Power, Settings, X } from "lucide-react";
import { RaspiInterfaceConfig } from "./raspiPyodideEngine";

const BOOT_LOGS = [
  "[    0.000000] Booting Linux on physical CPU 0x0000000000 (ARM Cortex-A76)",
  "[    0.412891] Raspberry Pi 5 Firmware: Bookworm 64-bit Kernel 6.6.51",
  "[  OK  ] Started systemd-udevd.service — Rule-based Manager for Device Events.",
  "[  OK  ] Mounted /home/pi/citra — MicroSD 32GB UHS-I Class 10.",
  "[  OK  ] Activated MIPI CSI-0 Camera & 40-Pin GPIO RP1 Controller.",
  "[  OK  ] Started Flask Web Server (http://127.0.0.1:5000) & SQLite3.",
  "[  OK  ] Reached target Graphical Interface (Raspberry Pi OS Desktop).",
];

export const RaspiBootOverlay: React.FC<{
  aktif: boolean;
  onSelesai: () => void;
}> = ({ aktif, onSelesai }) => {
  const [barisTampil, setBarisTampil] = useState<number>(1);

  useEffect(() => {
    if (!aktif) {
      setBarisTampil(1);
      return;
    }
    const timer = setInterval(() => {
      setBarisTampil((prev) => {
        if (prev >= BOOT_LOGS.length) {
          clearInterval(timer);
          setTimeout(onSelesai, 350);
          return prev;
        }
        return prev + 1;
      });
    }, 260);
    return () => clearInterval(timer);
  }, [aktif, onSelesai]);

  if (!aktif) return null;

  return (
    <div className="absolute inset-0 z-40 bg-black/95 p-4 flex flex-col justify-between font-mono text-[11px] text-slate-200">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-lg">
            <span>🍓</span><span>🍓</span><span>🍓</span><span>🍓</span>
            <span className="text-xs text-slate-400 ml-2">4-Core ARM Boot</span>
          </div>
          <button
            type="button"
            onClick={onSelesai}
            className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] cursor-pointer"
          >
            Lewati Boot
          </button>
        </div>

        <div className="space-y-1 pt-2">
          {BOOT_LOGS.slice(0, barisTampil).map((log, i) => (
            <div key={i} className={log.includes("[  OK  ]") ? "text-emerald-400" : "text-slate-300"}>
              {log}
            </div>
          ))}
        </div>
      </div>

      <div className="text-[10px] text-amber-300 flex items-center gap-1.5">
        <Power className="w-3.5 h-3.5 animate-pulse" /> Memuat Raspberry Pi OS Desktop...
      </div>
    </div>
  );
};

export const RaspiConfigModal: React.FC<{
  buka: boolean;
  config: RaspiInterfaceConfig;
  onUbah: (baru: RaspiInterfaceConfig) => void;
  onTutup: () => void;
}> = ({ buka, config, onUbah, onTutup }) => {
  if (!buka) return null;

  const items: {
    key: keyof RaspiInterfaceConfig;
    kode: string;
    judul: string;
    ket: string;
  }[] = [
    { key: "camera", kode: "I1", judul: "Camera (MIPI CSI)", ket: "Wajib ON agar Picamera2 / Pi Camera 3 bisa mengambil citra" },
    { key: "spi", kode: "I2", judul: "SPI Interface", ket: "Wajib ON untuk komunikasi layar sentuh LCD TFT SPI" },
    { key: "i2c", kode: "I3", judul: "I2C Interface", ket: "Aktifkan bus SDA/SCL (GPIO2/GPIO3) untuk sensor I2C" },
    { key: "ssh", kode: "I4", judul: "SSH Remote", ket: "Izinkan akses remote terminal dari laptop/PC" },
  ];

  return (
    <div className="absolute inset-0 z-50 bg-[#0b3d91]/95 flex items-center justify-center p-4 font-mono">
      <div className="bg-slate-200 text-slate-900 border-4 border-white shadow-2xl rounded-lg max-w-md w-full p-4 space-y-3">
        <div className="flex items-center justify-between border-b-2 border-slate-400 pb-2">
          <span className="font-black text-xs text-[#0b3d91] flex items-center gap-1.5">
            <Settings className="w-4 h-4" /> Raspberry Pi Software Configuration Tool (raspi-config)
          </span>
          <button type="button" onClick={onTutup} className="text-slate-700 hover:text-rose-600 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[11px] text-slate-700">
          Interface Options — Klik opsi untuk mengaktifkan/mematikan antarmuka hardware:
        </p>

        <div className="space-y-1.5">
          {items.map((it) => {
            const aktif = config[it.key];
            return (
              <button
                key={it.key}
                type="button"
                onClick={() => onUbah({ ...config, [it.key]: !aktif })}
                className="w-full text-left p-2 rounded border border-slate-400 bg-white hover:bg-blue-50 flex items-center justify-between gap-2 cursor-pointer"
              >
                <div>
                  <div className="text-xs font-black text-slate-900">
                    {it.kode} {it.judul}
                  </div>
                  <div className="text-[10px] text-slate-600">{it.ket}</div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-black shrink-0 flex items-center gap-1 ${
                    aktif ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"
                  }`}
                >
                  {aktif && <Check className="w-3 h-3" />}
                  {aktif ? "ENABLED" : "DISABLED"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={onTutup}
            className="px-4 py-1.5 rounded bg-[#0b3d91] hover:bg-blue-800 text-white text-xs font-black cursor-pointer"
          >
            &lt;Finish&gt;
          </button>
        </div>
      </div>
    </div>
  );
};