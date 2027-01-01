"use client";

import React from "react";
import { TitikPinFisik } from "./pinoutDefinitions";

export const DAFTAR_TIPE_BIMA_HW = [
  "battery_shield_2s",
  "ina219_module",
  "dht22_3pin",
  "max485_module",
  "npk_rs485_probe",
] as const;

export function apakahBimaHardware(tipe: string): boolean {
  return (DAFTAR_TIPE_BIMA_HW as readonly string[]).includes(tipe);
}

export const PALET_BIMA_HW: {
  tipe: string;
  label: string;
  kategori: string;
  subKategoriSensor?: string;
  defaultSensor?: number;
}[] = [
  { tipe: "battery_shield_2s", label: "Battery Shield 18650 (2-Slot)", kategori: "Power & Baterai", defaultSensor: 84 },
  { tipe: "ina219_module", label: "INA219 DC Current Sensor (I2C)", kategori: "Sensor", subKategoriSensor: "Daya & Energi", defaultSensor: 85 },
  { tipe: "dht22_3pin", label: "DHT22 Module (3-Pin PCB)", kategori: "Sensor", subKategoriSensor: "Suhu & Lingkungan", defaultSensor: 29 },
  { tipe: "max485_module", label: "MAX485 TTL to RS485", kategori: "Komunikasi", defaultSensor: 1 },
  { tipe: "npk_rs485_probe", label: "RS485 3-in-1 NPK Sensor", kategori: "Sensor", subKategoriSensor: "Pertanian & Tanah", defaultSensor: 142 },
];

export function ambilLayoutBimaHardware(tipe: string): {
  lebar: number;
  tinggi: number;
  fungsiUtama: string;
  pins: TitikPinFisik[];
} | null {
  if (tipe === "battery_shield_2s") {
    return {
      lebar: 112,
      tinggi: 146,
      fungsiUtama: "18650 Battery Shield 2-Slot (Output 5V/3V + USB-A + Charging)",
      pins: [
        { idPin: "OUT_5V", nomorPin: 1, nama: "Output 5V DC", x: 104, y: 46, sisi: "kanan", kategori: "POWER", keterangan: "Hubungkan ke Vin+ INA219 atau 5V ESP32-C6" },
        { idPin: "OUT_3V3", nomorPin: 2, nama: "Output 3.3V DC", x: 104, y: 74, sisi: "kanan", kategori: "POWER", keterangan: "Output teregulasi 3.3V" },
        { idPin: "GND", nomorPin: 3, nama: "Ground (GND)", x: 104, y: 102, sisi: "kanan", kategori: "GND", keterangan: "Hubungkan ke GND rangkaian" },
      ],
    };
  }
  if (tipe === "ina219_module") {
    return {
      lebar: 122,
      tinggi: 110,
      fungsiUtama: "INA219 DC Current & Power Sensor (I2C, Shunt R100)",
      pins: [
        { idPin: "VIN_PLUS", nomorPin: 1, nama: "Terminal Vin+ (Dari Baterai)", x: 46, y: 12, sisi: "atas", kategori: "POWER", keterangan: "Masukan daya (+) dari Battery Shield 5V" },
        { idPin: "VIN_MINUS", nomorPin: 2, nama: "Terminal Vin- (Ke Beban)", x: 76, y: 12, sisi: "atas", kategori: "POWER", keterangan: "Keluaran daya (+) menuju Pin 5V ESP32-C6" },
        { idPin: "VCC", nomorPin: 3, nama: "VCC (3.3V / 5V)", x: 24, y: 100, sisi: "bawah", kategori: "POWER", keterangan: "Catu daya logika I2C" },
        { idPin: "GND", nomorPin: 4, nama: "GND", x: 48, y: 100, sisi: "bawah", kategori: "GND", keterangan: "Ground" },
        { idPin: "SCL", nomorPin: 5, nama: "SCL (I2C Clock)", x: 74, y: 100, sisi: "bawah", kategori: "I2C", keterangan: "Hubungkan ke GPIO7 ESP32-C6" },
        { idPin: "SDA", nomorPin: 6, nama: "SDA (I2C Data)", x: 98, y: 100, sisi: "bawah", kategori: "I2C", keterangan: "Hubungkan ke GPIO6 ESP32-C6" },
      ],
    };
  }
  if (tipe === "dht22_3pin") {
    return {
      lebar: 86,
      tinggi: 112,
      fungsiUtama: "Sensor Suhu & Kelembapan DHT22 AM2302 (Modul PCB 3 Kaki: +, out, -)",
      pins: [
        { idPin: "VCC", nomorPin: 1, nama: "Pin (+) VCC 3.3V-5V", x: 23, y: 102, sisi: "bawah", kategori: "POWER", keterangan: "Hubungkan ke 3V3 / 5V" },
        { idPin: "DATA", nomorPin: 2, nama: "Pin (out) DATA", x: 43, y: 102, sisi: "bawah", kategori: "GPIO", keterangan: "Hubungkan ke GPIO2 ESP32-C6" },
        { idPin: "GND", nomorPin: 3, nama: "Pin (-) GND", x: 63, y: 102, sisi: "bawah", kategori: "GND", keterangan: "Hubungkan ke GND" },
      ],
    };
  }
  if (tipe === "max485_module") {
    return {
      lebar: 126,
      tinggi: 76,
      fungsiUtama: "Modul Transceiver MAX485 TTL to RS485 (RO, RE, DE, DI <-> A, B)",
      pins: [
        { idPin: "RO", nomorPin: 1, nama: "RO (Receiver Out)", x: 10, y: 16, sisi: "kiri", kategori: "UART", keterangan: "Hubungkan ke GPIO16 ESP32-C6" },
        { idPin: "RE", nomorPin: 2, nama: "RE (Receiver Enable)", x: 10, y: 31, sisi: "kiri", kategori: "GPIO", keterangan: "Hubungkan ke GPIO17 ESP32-C6" },
        { idPin: "DE", nomorPin: 3, nama: "DE (Driver Enable)", x: 10, y: 46, sisi: "kiri", kategori: "GPIO", keterangan: "Hubungkan ke GPIO17 ESP32-C6" },
        { idPin: "DI", nomorPin: 4, nama: "DI (Driver In)", x: 10, y: 61, sisi: "kiri", kategori: "UART", keterangan: "Hubungkan ke GPIO18 ESP32-C6" },
        { idPin: "A", nomorPin: 5, nama: "RS485 A (+)", x: 116, y: 26, sisi: "kanan", kategori: "UART", keterangan: "Hubungkan ke kabel A Sensor NPK" },
        { idPin: "B", nomorPin: 6, nama: "RS485 B (-)", x: 116, y: 50, sisi: "kanan", kategori: "UART", keterangan: "Hubungkan ke kabel B Sensor NPK" },
      ],
    };
  }
  if (tipe === "npk_rs485_probe") {
    return {
      lebar: 98,
      tinggi: 122,
      fungsiUtama: "Sensor Hara Tanah 3-in-1 NPK & Soil EC (Probe Stainless RS485)",
      pins: [
        { idPin: "RS485_A", nomorPin: 1, nama: "Kabel RS485 A (Kuning)", x: 10, y: 26, sisi: "kiri", kategori: "UART", keterangan: "Hubungkan ke terminal A MAX485" },
        { idPin: "RS485_B", nomorPin: 2, nama: "Kabel RS485 B (Biru)", x: 10, y: 48, sisi: "kiri", kategori: "UART", keterangan: "Hubungkan ke terminal B MAX485" },
      ],
    };
  }
  return null;
}

export const VisualBimaHardware: React.FC<{
  tipe: string;
  nilaiSensor?: number;
  nyala?: boolean;
  ukuran?: "kanvas" | "ikon";
}> = ({ tipe, nilaiSensor = 0, nyala = true, ukuran = "kanvas" }) => {
  const isIkon = ukuran === "ikon";

  // 1. BATTERY SHIELD 18650 2-SLOT (PCB HITAM + PORT USB-A + 2 SLOT BATERAI)
  if (tipe === "battery_shield_2s") {
    return (
      <svg viewBox="0 0 112 146" className={isIkon ? "w-10 h-12" : "w-full h-full"}>
        <rect x="6" y="8" width="94" height="132" rx="8" fill="#111827" stroke="#475569" strokeWidth="1.5" />
        {/* Port USB-A perak di atas */}
        <rect x="40" y="2" width="26" height="16" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
        <rect x="44" y="4" width="18" height="7" fill="#1e293b" />
        {/* Tombol power & LED indikator */}
        <rect x="13" y="14" width="9" height="9" rx="2" fill="#334155" stroke="#94a3b8" strokeWidth="0.8" />
        <circle cx="88" cy="18" r="3" fill={nyala ? "#22c55e" : "#14532d"} />
        {/* 2 Slot Baterai 18650 */}
        {[16, 56].map((xSlot, i) => (
          <g key={i}>
            <rect x={xSlot} y="28" width="34" height="102" rx="4" fill="#09090b" stroke="#3f3f46" strokeWidth="1.2" />
            <rect x={xSlot + 4} y="34" width="26" height="90" rx="3" fill="#1d4ed8" opacity="0.85" />
            <rect x={xSlot + 9} y="30" width="16" height="5" rx="1" fill="#eab308" />
            <rect x={xSlot + 9} y="123" width="16" height="5" rx="1" fill="#eab308" />
            <text x={xSlot + 17} y="78" textAnchor="middle" fontSize="7" fill="#e0f2fe" fontFamily="monospace" fontWeight="bold">
              18650
            </text>
            <text x={xSlot + 17} y="92" textAnchor="middle" fontSize="6" fill="#93c5fd" fontFamily="monospace">
              3.7V
            </text>
          </g>
        ))}
        {/* Label Header Output kanan */}
        <text x="97" y="48" textAnchor="end" fontSize="6" fill="#f87171" fontFamily="monospace" fontWeight="bold">5V</text>
        <text x="97" y="76" textAnchor="end" fontSize="6" fill="#fbbf24" fontFamily="monospace" fontWeight="bold">3V</text>
        <text x="97" y="104" textAnchor="end" fontSize="6" fill="#94a3b8" fontFamily="monospace" fontWeight="bold">GND</text>
      </svg>
    );
  }

  // 2. INA219 DC CURRENT SENSOR (PCB BIRU + TERMINAL HIJAU + SHUNT R100)
  if (tipe === "ina219_module") {
    return (
      <svg viewBox="0 0 122 110" className={isIkon ? "w-11 h-10" : "w-full h-full"}>
        <rect x="6" y="12" width="110" height="86" rx="7" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="1.5" />
        {/* 4 Lubang Baut Sudut */}
        {[[15, 21], [107, 21], [15, 89], [107, 89]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="4.5" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.5" />
        ))}
        {/* Terminal Sekrup Hijau Vin+ / Vin- */}
        <rect x="34" y="6" width="54" height="26" rx="3" fill="#16a34a" stroke="#86efac" strokeWidth="1.2" />
        <circle cx="47" cy="19" r="6" fill="#cbd5e1" stroke="#475569" strokeWidth="1" />
        <line x1="43" y1="19" x2="51" y2="19" stroke="#334155" strokeWidth="1.4" />
        <circle cx="75" cy="19" r="6" fill="#cbd5e1" stroke="#475569" strokeWidth="1" />
        <line x1="71" y1="19" x2="79" y2="19" stroke="#334155" strokeWidth="1.4" />
        {/* Resistor Shunt R100 */}
        <rect x="38" y="38" width="46" height="16" rx="2" fill="#18181b" stroke="#cbd5e1" strokeWidth="1.4" />
        <text x="61" y="49" textAnchor="middle" fontSize="8.5" fill="#f8fafc" fontFamily="monospace" fontWeight="bold">
          R100
        </text>
        <text x="61" y="66" textAnchor="middle" fontSize="7" fill="#e0f2fe" fontFamily="monospace" fontWeight="bold">
          INA219 I2C
        </text>
        <text x="61" y="77" textAnchor="middle" fontSize="6.5" fill="#fde047" fontFamily="monospace">
          {nilaiSensor || 85} mA
        </text>
        {/* Header Pin Bawah */}
        <rect x="18" y="88" width="86" height="10" rx="2" fill="#09090b" />
        <text x="24" y="85" textAnchor="middle" fontSize="5.5" fill="#fff" fontFamily="monospace">VCC</text>
        <text x="48" y="85" textAnchor="middle" fontSize="5.5" fill="#fff" fontFamily="monospace">GND</text>
        <text x="74" y="85" textAnchor="middle" fontSize="5.5" fill="#7dd3fc" fontFamily="monospace">SCL</text>
        <text x="98" y="85" textAnchor="middle" fontSize="5.5" fill="#7dd3fc" fontFamily="monospace">SDA</text>
      </svg>
    );
  }

  // 3. DHT22 3-KAKI BREAKOUT (BODY PUTIH AM2302 + PCB HITAM + 3 PIN: + out -)
  if (tipe === "dht22_3pin") {
    return (
      <svg viewBox="0 0 86 112" className={isIkon ? "w-9 h-12" : "w-full h-full"}>
        {/* PCB Hitam */}
        <rect x="13" y="14" width="60" height="86" rx="5" fill="#111827" stroke="#475569" strokeWidth="1.4" />
        {/* Body Putih DHT22 dengan Kisi-Kisi */}
        <rect x="17" y="6" width="52" height="58" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
        {[14, 24, 34, 44].map((ry) =>
          [23, 33, 43, 53].map((rx) => (
            <rect key={`${rx}-${ry}`} x={rx} y={ry} width="6" height="6" rx="1" fill="#cbd5e1" />
          ))
        )}
        <text x="43" y="59" textAnchor="middle" fontSize="6" fill="#475569" fontFamily="monospace" fontWeight="bold">
          AM2302
        </text>
        {/* Lubang baut tengah PCB */}
        <circle cx="43" cy="76" r="5" fill="#020617" stroke="#94a3b8" strokeWidth="1.5" />
        {/* 3 Kaki Pin: +  out  - */}
        <text x="23" y="94" textAnchor="middle" fontSize="7.5" fill="#f87171" fontFamily="monospace" fontWeight="bold">+</text>
        <text x="43" y="94" textAnchor="middle" fontSize="6.5" fill="#4ade80" fontFamily="monospace" fontWeight="bold">out</text>
        <text x="63" y="94" textAnchor="middle" fontSize="8" fill="#cbd5e1" fontFamily="monospace" fontWeight="bold">-</text>
        <line x1="23" y1="98" x2="23" y2="108" stroke="#cbd5e1" strokeWidth="2.5" />
        <line x1="43" y1="98" x2="43" y2="108" stroke="#cbd5e1" strokeWidth="2.5" />
        <line x1="63" y1="98" x2="63" y2="108" stroke="#cbd5e1" strokeWidth="2.5" />
      </svg>
    );
  }

  // 4. MAX485 TTL TO RS485 (PCB BIRU + IC MAX485 + TERMINAL HIJAU A/B)
  if (tipe === "max485_module") {
    return (
      <svg viewBox="0 0 126 76" className={isIkon ? "w-12 h-8" : "w-full h-full"}>
        <rect x="8" y="8" width="110" height="60" rx="5" fill="#1e40af" stroke="#60a5fa" strokeWidth="1.4" />
        {/* Header 4-Pin Kiri (RO, RE, DE, DI) */}
        <rect x="8" y="12" width="10" height="52" rx="1" fill="#09090b" />
        <text x="22" y="19" fontSize="6.5" fill="#e0f2fe" fontFamily="monospace" fontWeight="bold">RO</text>
        <text x="22" y="34" fontSize="6.5" fill="#e0f2fe" fontFamily="monospace" fontWeight="bold">RE</text>
        <text x="22" y="49" fontSize="6.5" fill="#e0f2fe" fontFamily="monospace" fontWeight="bold">DE</text>
        <text x="22" y="64" fontSize="6.5" fill="#e0f2fe" fontFamily="monospace" fontWeight="bold">DI</text>
        {/* IC MAX485 di Tengah */}
        <rect x="44" y="22" width="32" height="32" rx="2" fill="#18181b" stroke="#94a3b8" strokeWidth="1" />
        <text x="60" y="36" textAnchor="middle" fontSize="6.2" fill="#cbd5e1" fontFamily="monospace" fontWeight="bold">MAX</text>
        <text x="60" y="46" textAnchor="middle" fontSize="6.2" fill="#cbd5e1" fontFamily="monospace" fontWeight="bold">485</text>
        {/* Terminal Sekrup Hijau A/B di Kanan */}
        <rect x="86" y="14" width="28" height="48" rx="3" fill="#16a34a" stroke="#86efac" strokeWidth="1.2" />
        <circle cx="100" cy="27" r="6" fill="#cbd5e1" stroke="#475569" strokeWidth="1" />
        <circle cx="100" cy="49" r="6" fill="#cbd5e1" stroke="#475569" strokeWidth="1" />
        <text x="82" y="29" textAnchor="end" fontSize="7" fill="#fde047" fontFamily="monospace" fontWeight="bold">A</text>
        <text x="82" y="51" textAnchor="end" fontSize="7" fill="#fde047" fontFamily="monospace" fontWeight="bold">B</text>
      </svg>
    );
  }

  // 5. RS485 3-IN-1 NPK SENSOR PROBE (BODY HITAM + LABEL BIRU + 3 JARUM STAINLESS)
  return (
    <svg viewBox="0 0 98 122" className={isIkon ? "w-10 h-12" : "w-full h-full"}>
      {/* Kabel hitam masuk dari kiri atas */}
      <path d="M 10 26 L 34 26 L 34 38" fill="none" stroke="#eab308" strokeWidth="2" />
      <path d="M 10 48 L 28 48 L 28 42 L 34 42" fill="none" stroke="#38bdf8" strokeWidth="2" />
      {/* Body Probe Resin Hitam */}
      <rect x="28" y="22" width="54" height="52" rx="6" fill="#18181b" stroke="#52525b" strokeWidth="1.5" />
      {/* Stiker Label Biru di Tengah */}
      <rect x="35" y="28" width="40" height="40" rx="3" fill="#38bdf8" />
      <text x="55" y="42" textAnchor="middle" fontSize="7.5" fill="#0f172a" fontFamily="monospace" fontWeight="bold">
        NPK 3in1
      </text>
      <text x="55" y="53" textAnchor="middle" fontSize="6" fill="#0c4a6e" fontFamily="monospace" fontWeight="bold">
        RS485
      </text>
      <text x="55" y="63" textAnchor="middle" fontSize="6.5" fill="#020617" fontFamily="monospace" fontWeight="bold">
        {nilaiSensor || 142}mg
      </text>
      {/* 3 Jarum Probe Stainless Steel */}
      <rect x="38" y="74" width="4" height="42" rx="2" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.7" />
      <rect x="53" y="74" width="4" height="42" rx="2" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.7" />
      <rect x="68" y="74" width="4" height="42" rx="2" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.7" />
    </svg>
  );
};