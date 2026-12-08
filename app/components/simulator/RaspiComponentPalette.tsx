"use client";

import React, { useState } from "react";
import { PackagePlus } from "lucide-react";
import { VisualRaspiVisionHardware } from "./RaspiVisionHardwareVisuals";

export interface ItemPaletRaspi {
  tipe: string;
  label: string;
  kategori: "Board Raspi" | "Kamera & Layar" | "Aktuator GPIO";
  badge: string;
}

export const DAFTAR_PALET_RASPI: ItemPaletRaspi[] = [
  { tipe: "raspberry_pi_sbc", label: "Raspberry Pi 5 (8GB)", kategori: "Board Raspi", badge: "40-Pin • BCM2712" },
  { tipe: "raspberry_pi_4b", label: "Raspberry Pi 4 Model B", kategori: "Board Raspi", badge: "40-Pin • Proposal PA" },
  { tipe: "raspberry_pi_3b", label: "Raspberry Pi 3 Model B", kategori: "Board Raspi", badge: "40-Pin • Quad-Core" },
  { tipe: "raspberry_pi_zero2w", label: "Raspberry Pi Zero 2 W", kategori: "Board Raspi", badge: "40-Pin • Mini SBC" },
  { tipe: "raspi_cam_module3", label: "Pi Camera Module 3", kategori: "Kamera & Layar", badge: "12MP CSI • Utama" },
  { tipe: "usb_webcam_hd", label: "USB Webcam HD 1080p", kategori: "Kamera & Layar", badge: "USB3 • Alternatif" },
  { tipe: "lcd_tft_touch_35", label: "LCD TFT Touch 3.5\"", kategori: "Kamera & Layar", badge: "480×320 • Ringkas" },
  { tipe: "lcd_tft_touch_50", label: "LCD Touch 5.0\" HD", kategori: "Kamera & Layar", badge: "800×480 • Sedang" },
  { tipe: "lcd_tft_touch_70", label: "LCD HDMI Touch 7.0\"", kategori: "Kamera & Layar", badge: "1024×600 • Besar" },
  { tipe: "raspi_led", label: "LED Indikator 5mm", kategori: "Aktuator GPIO", badge: "GPIO Digital Out" },
  { tipe: "raspi_buzzer", label: "Buzzer Alarm 5V", kategori: "Aktuator GPIO", badge: "GPIO / PWM Out" },
  { tipe: "raspi_relay", label: "Modul Relay 1-Ch 5V", kategori: "Aktuator GPIO", badge: "Kontrol Pompa/Lampu" },
];

export function isRaspiBoardType(tipe: string): boolean {
  return (
    tipe === "raspberry_pi_sbc" ||
    tipe === "raspberry_pi_4b" ||
    tipe === "raspberry_pi_3b" ||
    tipe === "raspberry_pi_zero2w"
  );
}

const IkonMiniAktuator: React.FC<{ tipe: string }> = ({ tipe }) => {
  if (tipe === "raspi_led") {
    return (
      <svg viewBox="0 0 48 48" className="w-10 h-10">
        <path d="M 16 30 L 16 18 A 8 8 0 0 1 32 18 L 32 30 Z" fill="#ef4444" stroke="#fca5a5" strokeWidth="1.5" />
        <line x1="20" y1="30" x2="20" y2="42" stroke="#cbd5e1" strokeWidth="2.5" />
        <line x1="28" y1="30" x2="28" y2="42" stroke="#94a3b8" strokeWidth="2.5" />
      </svg>
    );
  }
  if (tipe === "raspi_buzzer") {
    return (
      <svg viewBox="0 0 48 48" className="w-10 h-10">
        <circle cx="24" cy="21" r="13" fill="#18181b" stroke="#facc15" strokeWidth="2" />
        <circle cx="24" cy="21" r="4" fill="#09090b" stroke="#94a3b8" strokeWidth="1.2" />
        <line x1="18" y1="34" x2="18" y2="43" stroke="#ef4444" strokeWidth="2.5" />
        <line x1="30" y1="34" x2="30" y2="43" stroke="#94a3b8" strokeWidth="2.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10">
      <rect x="6" y="8" width="36" height="26" rx="4" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.5" />
      <rect x="12" y="13" width="24" height="14" rx="2" fill="#0284c7" />
      <text x="24" y="22" textAnchor="middle" fontSize="6" fill="#fff" fontFamily="monospace" fontWeight="bold">RELAY</text>
      <line x1="18" y1="34" x2="18" y2="43" stroke="#eab308" strokeWidth="2.5" />
      <line x1="30" y1="34" x2="30" y2="43" stroke="#94a3b8" strokeWidth="2.5" />
    </svg>
  );
};

export const RaspiComponentPalette: React.FC<{
  onTambahKlik: (item: ItemPaletRaspi) => void;
}> = ({ onTambahKlik }) => {
  const [filterKat, setFilterKat] = useState<string>("Semua");
  const kategoriList = ["Semua", "Board Raspi", "Kamera & Layar", "Aktuator GPIO"];

  const itemTampil =
    filterKat === "Semua"
      ? DAFTAR_PALET_RASPI
      : DAFTAR_PALET_RASPI.filter((x) => x.kategori === filterKat);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-black text-amber-300 uppercase flex items-center gap-1.5">
          <PackagePlus className="w-4 h-4" /> Gudang Komponen Raspberry Pi (Tarik / Klik ke Kanvas)
        </span>
        <div className="flex flex-wrap items-center gap-1">
          {kategoriList.map((kat) => (
            <button
              key={kat}
              type="button"
              onClick={() => setFilterKat(kat)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer border transition ${
                filterKat === kat
                  ? "bg-emerald-500 text-slate-950 border-white"
                  : "bg-slate-950 text-slate-300 border-slate-700 hover:border-emerald-400"
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
        {itemTampil.map((item) => {
          const isBoard = isRaspiBoardType(item.tipe);
          const isAktuator =
            item.tipe === "raspi_led" ||
            item.tipe === "raspi_buzzer" ||
            item.tipe === "raspi_relay";

          return (
            <div
              key={item.tipe}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData("application/raspi-item", JSON.stringify(item));
              }}
              onClick={() => onTambahKlik(item)}
              title="Tarik (Drag & Drop) ke kanvas bawah atau klik untuk menambahkan"
              className="bg-slate-950/90 hover:bg-slate-800/90 border border-slate-800 hover:border-emerald-400 rounded-xl p-2 flex flex-col items-center text-center gap-1 cursor-grab active:cursor-grabbing transition select-none"
            >
              <div className="h-11 flex items-center justify-center">
                {isAktuator ? (
                  <IkonMiniAktuator tipe={item.tipe} />
                ) : (
                  <VisualRaspiVisionHardware
                    tipe={isBoard ? "raspberry_pi_sbc" : item.tipe}
                    nilaiSensor={85}
                    nyala={true}
                    ukuran="ikon"
                  />
                )}
              </div>
              <div className="text-[10px] font-bold text-slate-100 leading-tight line-clamp-1">
                {item.label}
              </div>
              <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                {item.badge}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};