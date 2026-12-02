"use client";

import React from "react";
import { TitikPinFisik } from "./pinoutDefinitions";

export const DAFTAR_TIPE_CUSTOM_BARU = [
  "rain_drop_yl83",
  "capacitive_soil_v12",
  "motor_jga25_370",
] as const;

export const PALET_CUSTOM_3_HARDWARE: { tipe: string; label: string; kategori: string; subKategoriSensor?: string; defaultSensor?: number; defaultResistor?: number; }[] = [
  {
    tipe: "rain_drop_yl83",
    label: "Rain Drop Sensor YL-83 (4p)",
    kategori: "Sensor",
    subKategoriSensor: "Air, Hujan & Tanah",
    defaultSensor: 0,
  },
  {
    tipe: "capacitive_soil_v12",
    label: "Capacitive Soil v1.2 (3p)",
    kategori: "Sensor",
    subKategoriSensor: "Air, Hujan & Tanah",
    defaultSensor: 10,
  },
  {
    tipe: "motor_jga25_370",
    label: "Motor DC Gearbox JGA25-370 (6p)",
    kategori: "Aktuator & Motor",
    defaultSensor: 130,
  },
];

// ============================================================================
// 1. DEFINISI PINOUT FISIK SESUAI JUMLAH KAKI ASLI (4-PIN, 3-PIN, 6-PIN)
// ============================================================================
export function ambilLayoutCustomHardware(tipe: string): {
  lebar: number;
  tinggi: number;
  fungsiUtama: string;
  pins: TitikPinFisik[];
} | null {
  if (tipe === "rain_drop_yl83") {
    return {
      lebar: 132,
      tinggi: 120,
      fungsiUtama: "Mendeteksi tetesan dan intensitas air hujan (4 Pin: VCC, GND, DO, AO)",
      pins: [
        {
          idPin: "VCC",
          nomorPin: 1,
          nama: "Pin 1: VCC (+3.3V / 5V)",
          x: 28,
          y: 114,
          sisi: "bawah",
          kategori: "POWER",
          keterangan: "Catu daya positif modul komparator LM393 YL-83",
        },
        {
          idPin: "GND",
          nomorPin: 2,
          nama: "Pin 2: GND (Ground 0V)",
          x: 54,
          y: 114,
          sisi: "bawah",
          kategori: "GND",
          keterangan: "Referensi Ground 0V ke ESP32",
        },
        {
          idPin: "DO",
          nomorPin: 3,
          nama: "Pin 3: DO (Digital Out)",
          x: 80,
          y: 114,
          sisi: "bawah",
          kategori: "GPIO",
          keterangan: "Output Digital HIGH/LOW berdasarkan trimpot sensitivitas",
        },
        {
          idPin: "AO",
          nomorPin: 4,
          nama: "Pin 4: AO (Analog Out)",
          x: 106,
          y: 114,
          sisi: "bawah",
          kategori: "ADC",
          keterangan: "Output Analog intensitas hujan -> ke GPIO35 / ADC ESP32",
        },
      ],
    };
  }

  if (tipe === "capacitive_soil_v12") {
    return {
      lebar: 118,
      tinggi: 124,
      fungsiUtama: "Mengukur kelembapan tanah anti-korosi secara kapasitif (3 Pin: GND, VCC, AOUT)",
      pins: [
        {
          idPin: "GND",
          nomorPin: 1,
          nama: "Pin 1: GND (Kabel Hitam)",
          x: 32,
          y: 118,
          sisi: "bawah",
          kategori: "GND",
          keterangan: "Ground 0V (Kabel Hitam konektor JST 3-pin)",
        },
        {
          idPin: "VCC",
          nomorPin: 2,
          nama: "Pin 2: VCC (Kabel Merah +3.3V/5V)",
          x: 59,
          y: 118,
          sisi: "bawah",
          kategori: "POWER",
          keterangan: "Sumber daya 3.3V–5V (Kabel Merah konektor JST 3-pin)",
        },
        {
          idPin: "AOUT",
          nomorPin: 3,
          nama: "Pin 3: AOUT (Kabel Kuning Analog)",
          x: 86,
          y: 118,
          sisi: "bawah",
          kategori: "ADC",
          keterangan: "Sinyal analog kelembapan tanah -> ke GPIO34 ESP32",
        },
      ],
    };
  }

  if (tipe === "motor_jga25_370") {
    return {
      lebar: 152,
      tinggi: 116,
      fungsiUtama: "Motor DC Gearbox 6V 130RPM + Hall Encoder 6-Pin untuk pompa/penggerak irigasi",
      pins: [
        {
          idPin: "M1",
          nomorPin: 1,
          nama: "Pin 1: M1 / Motor+ (Kabel Merah)",
          x: 20,
          y: 110,
          sisi: "bawah",
          kategori: "POWER",
          keterangan: "Catu daya Motor DC (+) 6V-12V / Output Driver / GPIO32",
        },
        {
          idPin: "ENC_GND",
          nomorPin: 2,
          nama: "Pin 2: Encoder GND (Kabel Hitam)",
          x: 42,
          y: 110,
          sisi: "bawah",
          kategori: "GND",
          keterangan: "Ground sensor Hall Encoder (0V)",
        },
        {
          idPin: "ENC_A",
          nomorPin: 3,
          nama: "Pin 3: Encoder C1 / Phase A (Kabel Kuning)",
          x: 64,
          y: 110,
          sisi: "bawah",
          kategori: "GPIO",
          keterangan: "Pulsa kecepatan putaran Hall Phase A -> ke GPIO18 ESP32",
        },
        {
          idPin: "ENC_B",
          nomorPin: 4,
          nama: "Pin 4: Encoder C2 / Phase B (Kabel Hijau)",
          x: 86,
          y: 110,
          sisi: "bawah",
          kategori: "GPIO",
          keterangan: "Pulsa arah putaran Hall Phase B -> ke GPIO19 ESP32",
        },
        {
          idPin: "ENC_VCC",
          nomorPin: 5,
          nama: "Pin 5: Encoder VCC (Kabel Biru +3.3V/5V)",
          x: 108,
          y: 110,
          sisi: "bawah",
          kategori: "POWER",
          keterangan: "Catu daya sirkuit Hall Encoder 3.3V / 5V",
        },
        {
          idPin: "M2",
          nomorPin: 6,
          nama: "Pin 6: M2 / Motor- (Kabel Putih)",
          x: 130,
          y: 110,
          sisi: "bawah",
          kategori: "GND",
          keterangan: "Catu daya Motor DC (-) / GND Driver",
        },
      ],
    };
  }

  return null;
}

// ============================================================================
// 2. KONFIGURASI SLIDER INSPECTOR KANAN UNTUK 3 KOMPONEN BARU
// ============================================================================
export function ambilRentangCustomHardware(tipe: string): {
  punyaSlider: boolean;
  labelParameter: string;
  catatanFisik: string;
  min: number;
  max: number;
  step: number;
  satuan: string;
  defaultVal: number;
} | null {
  if (tipe === "rain_drop_yl83") {
    return {
      punyaSlider: true, labelParameter: "INTENSITAS HUJAN (RAIN DROP YL-83)",
      min: 0,
      max: 100,
      step: 1,
      satuan: "%",
      defaultVal: 0,
      catatanFisik:
        "0% (Kering / Tidak Hujan) s/d 100% (Hujan Deras pada papan sensor YL-83).",
    };
  }
  if (tipe === "capacitive_soil_v12") {
    return {
      punyaSlider: true, labelParameter: "KELEMBAPAN TANAH (CAPACITIVE SOIL v1.2)",
      min: 0,
      max: 100,
      step: 1,
      satuan: "%",
      defaultVal: 10,
      catatanFisik:
        "0% (Sangat Kering — Pompa Irigasi Aktif) s/d 100% (Tanah Basah Jenuh).",
    };
  }
  if (tipe === "motor_jga25_370") {
    return {
      punyaSlider: true, labelParameter: "KECEPATAN MOTOR DC GEARBOX JGA25-370",
      min: 0,
      max: 130,
      step: 5,
      satuan: "RPM",
      defaultVal: 130,
      catatanFisik:
        "Kecepatan putar poros gearbox JGA25-370 (6V 130 RPM) lengkap pembacaan Hall Encoder 6-pin.",
    };
  }
  return null;
}

// ============================================================================
// 3. VISUAL SVG REALISTIS SESUAI FOTO ASLI MASING-MASING KOMPONEN
// ============================================================================
export const VisualCustomHardwareRealistis: React.FC<{
  tipe: string;
  nilaiSensor?: number;
  nyala?: boolean;
  ukuran?: "ikon" | "kanvas";
}> = ({ tipe, nilaiSensor = 0, nyala = false, ukuran = "kanvas" }) => {
  const isIkon = ukuran === "ikon";

  // --------------------------------------------------------------------------
  // A. RAIN DROP SENSOR YL-83 + MODUL BIRU LM393 (4 PIN: VCC, GND, DO, AO)
  // --------------------------------------------------------------------------
  if (tipe === "rain_drop_yl83") {
    const hujanPersen = Math.max(0, Math.min(100, nilaiSensor));
    const sedangHujan = nyala && hujanPersen >= 40;

    return (
      <svg
        viewBox="0 0 132 120"
        className={isIkon ? "w-11 h-10" : "w-full h-full"}
      >
        {/* Papan Sensor Hitam YL-83 (Bagian Atas) */}
        <rect
          x="10"
          y="6"
          width="112"
          height="58"
          rx="5"
          fill="#111827"
          stroke="#475569"
          strokeWidth="1.8"
        />
        {/* 4 Lubang Baut Pojok PCB */}
        <circle cx="16" cy="12" r="2.2" fill="#e2e8f0" />
        <circle cx="116" cy="12" r="2.2" fill="#e2e8f0" />
        <circle cx="16" cy="58" r="2.2" fill="#e2e8f0" />
        <circle cx="116" cy="58" r="2.2" fill="#e2e8f0" />

        {/* Jalur Zig-Zag Perak Pendeteksi Air Hujan YL-83 */}
        {Array.from({ length: 11 }).map((_, idx) => (
          <rect
            key={idx}
            x={21 + idx * 8}
            y={idx % 2 === 0 ? 11 : 17}
            width="4.5"
            height="42"
            rx="1"
            fill={sedangHujan ? "#38bdf8" : "#cbd5e1"}
          />
        ))}
        <text
          x="111"
          y="39"
          fontSize="6"
          fill="#f8fafc"
          fontFamily="monospace"
          fontWeight="bold"
          transform="rotate(90 111 39)"
        >
          YL-83
        </text>

        {/* Efek Tetesan Air Hujan Saat Hujan >= 40% */}
        {sedangHujan && (
          <g>
            <circle cx="38" cy="28" r="4" fill="#0ea5e9" opacity="0.85" />
            <circle cx="68" cy="40" r="5" fill="#38bdf8" opacity="0.85" />
            <circle cx="90" cy="24" r="3.5" fill="#7dd3fc" opacity="0.9" />
          </g>
        )}

        {/* Kabel Penghubung 2-Pin ke Modul Komparator LM393 */}
        <line x1="56" y1="64" x2="56" y2="74" stroke="#ef4444" strokeWidth="2" />
        <line x1="76" y1="64" x2="76" y2="74" stroke="#94a3b8" strokeWidth="2" />

        {/* Modul Komparator Biru LM393 (Bagian Bawah) */}
        <rect
          x="14"
          y="73"
          width="104"
          height="36"
          rx="4"
          fill="#1d4ed8"
          stroke="#60a5fa"
          strokeWidth="1.5"
        />
        {/* Trimpot Biru Sensitivity Adjustment */}
        <rect
          x="48"
          y="78"
          width="18"
          height="18"
          rx="2"
          fill="#0284c7"
          stroke="#bae6fd"
          strokeWidth="1"
        />
        <circle cx="57" cy="87" r="5" fill="#e2e8f0" />
        <line x1="54" y1="87" x2="60" y2="87" stroke="#334155" strokeWidth="1.5" />
        <line x1="57" y1="84" x2="57" y2="90" stroke="#334155" strokeWidth="1.5" />

        {/* IC LM393 + LED Indikator */}
        <rect x="74" y="81" width="16" height="12" rx="1.5" fill="#0f172a" />
        <circle cx="28" cy="84" r="3" fill="#22c55e" />
        <circle
          cx="28"
          cy="94"
          r="3"
          fill={sedangHujan ? "#ef4444" : "#450a0a"}
        />

        {/* Label 4 Pin (VCC, GND, DO, AO) */}
        <text x="28" y="106" textAnchor="middle" fontSize="6" fill="#fff" fontFamily="monospace">VCC</text>
        <text x="54" y="106" textAnchor="middle" fontSize="6" fill="#fff" fontFamily="monospace">GND</text>
        <text x="80" y="106" textAnchor="middle" fontSize="6" fill="#fde047" fontFamily="monospace">DO</text>
        <text x="106" y="106" textAnchor="middle" fontSize="6" fill="#7dd3fc" fontFamily="monospace">AO</text>
      </svg>
    );
  }

  // --------------------------------------------------------------------------
  // B. CAPACITIVE SOIL MOISTURE SENSOR v1.2 (3 PIN: GND, VCC, AOUT)
  // --------------------------------------------------------------------------
  if (tipe === "capacitive_soil_v12") {
    const lembap = Math.max(0, Math.min(100, nilaiSensor));
    const kering = lembap < 30;

    return (
      <svg
        viewBox="0 0 118 124"
        className={isIkon ? "w-11 h-10" : "w-full h-full"}
      >
        {/* Bilah PCB Hitam Meruncing ke Atas (Bentuk Asli v1.2) */}
        <path
          d="M 59 5 L 86 24 L 86 84 L 98 84 L 98 110 L 20 110 L 20 84 L 32 84 L 32 24 Z"
          fill="#0f172a"
          stroke={kering ? "#f59e0b" : "#38bdf8"}
          strokeWidth="1.8"
        />

        {/* Area Elektroda Kapasitif + Indikator Level Air Tanah */}
        <rect
          x="39"
          y="25"
          width="40"
          height="55"
          rx="3"
          fill="#1e293b"
          stroke="#475569"
          strokeWidth="1"
        />
        <rect
          x="40"
          y={80 - Math.round((lembap / 100) * 54)}
          width="38"
          height={Math.round((lembap / 100) * 54)}
          rx="2"
          fill={kering ? "#ef4444" : "#0ea5e9"}
          opacity="0.7"
        />

        {/* Teks Asli pada PCB */}
        <text
          x="59"
          y="44"
          textAnchor="middle"
          fontSize="6.5"
          fill="#f8fafc"
          fontFamily="monospace"
          fontWeight="bold"
        >
          Capacitive
        </text>
        <text
          x="59"
          y="54"
          textAnchor="middle"
          fontSize="6"
          fill="#cbd5e1"
          fontFamily="monospace"
        >
          Soil v1.2
        </text>
        <text
          x="59"
          y="70"
          textAnchor="middle"
          fontSize="9"
          fill={kering ? "#fde047" : "#bae6fd"}
          fontFamily="monospace"
          fontWeight="bold"
        >
          {lembap}%
        </text>

        {/* Konektor Putih JST 3-Pin & Rangkaian SMD */}
        <rect x="24" y="88" width="70" height="16" rx="2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
        <rect x="29" y="92" width="6" height="8" fill="#0f172a" />
        <rect x="56" y="92" width="6" height="8" fill="#ef4444" />
        <rect x="83" y="92" width="6" height="8" fill="#eab308" />

        {/* Label 3 Pin Asli (GND, VCC, AOUT) */}
        <text x="32" y="112" textAnchor="middle" fontSize="6" fill="#cbd5e1" fontFamily="monospace" fontWeight="bold">GND</text>
        <text x="59" y="112" textAnchor="middle" fontSize="6" fill="#fca5a5" fontFamily="monospace" fontWeight="bold">VCC</text>
        <text x="86" y="112" textAnchor="middle" fontSize="6" fill="#fde047" fontFamily="monospace" fontWeight="bold">AOUT</text>
      </svg>
    );
  }

  // --------------------------------------------------------------------------
  // C. MOTOR DC GEARBOX JGA25-370 ENCODER (6 PIN: M1, GND, C1, C2, VCC, M2)
  // --------------------------------------------------------------------------
  return (
    <svg
      viewBox="0 0 152 116"
      className={isIkon ? "w-12 h-10" : "w-full h-full"}
    >
      {/* Poros Besi Shaft Gearbox Depan (Kanan) */}
      <rect
        x="126"
        y="37"
        width="22"
        height="10"
        rx="2"
        fill="#cbd5e1"
        stroke="#475569"
        strokeWidth="1.2"
      />
      {/* Indikator Putaran Poros / Semburan Pompa Saat ON */}
      {nyala && (
        <g>
          <circle
            cx="142"
            cy="42"
            r="10"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeDasharray="5 3"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 142 42"
              to="360 142 42"
              dur="0.6s"
              repeatCount="indefinite"
            />
          </circle>
          <text x="128" y="23" fontSize="7" fill="#34d399" fontWeight="bold" fontFamily="monospace">
            ON 130RPM
          </text>
        </g>
      )}

      {/* Kepala Gearbox Logam Silver */}
      <rect
        x="90"
        y="18"
        width="37"
        height="48"
        rx="5"
        fill="#94a3b8"
        stroke="#e2e8f0"
        strokeWidth="1.5"
      />
      <line x1="108" y1="18" x2="108" y2="66" stroke="#475569" strokeWidth="1.5" />

      {/* Bodi Utama Motor DC Silinder Perak */}
      <rect
        x="30"
        y="20"
        width="62"
        height="44"
        rx="4"
        fill="#cbd5e1"
        stroke="#64748b"
        strokeWidth="1.5"
      />
      {/* Stiker Label Asli JGA25-370 */}
      <rect x="37" y="25" width="48" height="34" rx="2" fill="#f8fafc" />
      <text x="61" y="37" textAnchor="middle" fontSize="7" fill="#0f172a" fontFamily="monospace" fontWeight="bold">
        JGA25-370
      </text>
      <text x="61" y="47" textAnchor="middle" fontSize="6" fill="#334155" fontFamily="monospace">
        DC6V 130RPM
      </text>
      <text x="61" y="55" textAnchor="middle" fontSize="5.5" fill={nyala ? "#059669" : "#64748b"} fontFamily="monospace" fontWeight="bold">
        {nyala ? "● RUNNING" : "○ STANDBY"}
      </text>

      {/* PCB Hall Encoder Merah + Cakram Magnet Hitam di Belakang (Kiri) */}
      <rect x="20" y="22" width="10" height="40" rx="2" fill="#b91c1c" stroke="#fca5a5" strokeWidth="1" />
      <rect x="9" y="30" width="11" height="24" rx="2" fill="#1e293b" stroke="#64748b" strokeWidth="1" />

      {/* Konektor JST Putih 6-Pin + 6 Kabel Warna Asli */}
      <rect x="14" y="75" width="124" height="24" rx="3" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.2" />
      <line x1="20" y1="64" x2="20" y2="75" stroke="#ef4444" strokeWidth="2.5" />
      <line x1="42" y1="64" x2="42" y2="75" stroke="#0f172a" strokeWidth="2.5" />
      <line x1="64" y1="64" x2="64" y2="75" stroke="#eab308" strokeWidth="2.5" />
      <line x1="86" y1="64" x2="86" y2="75" stroke="#22c55e" strokeWidth="2.5" />
      <line x1="108" y1="64" x2="108" y2="75" stroke="#3b82f6" strokeWidth="2.5" />
      <line x1="130" y1="64" x2="130" y2="75" stroke="#94a3b8" strokeWidth="2.5" />

      {/* Label 6 Pin Asli di Bawah */}
      <text x="20" y="90" textAnchor="middle" fontSize="6" fill="#dc2626" fontFamily="monospace" fontWeight="bold">M1</text>
      <text x="42" y="90" textAnchor="middle" fontSize="5.5" fill="#0f172a" fontFamily="monospace" fontWeight="bold">GND</text>
      <text x="64" y="90" textAnchor="middle" fontSize="6" fill="#a16207" fontFamily="monospace" fontWeight="bold">C1</text>
      <text x="86" y="90" textAnchor="middle" fontSize="6" fill="#15803d" fontFamily="monospace" fontWeight="bold">C2</text>
      <text x="108" y="90" textAnchor="middle" fontSize="5.5" fill="#1d4ed8" fontFamily="monospace" fontWeight="bold">VCC</text>
      <text x="130" y="90" textAnchor="middle" fontSize="6" fill="#475569" fontFamily="monospace" fontWeight="bold">M2</text>
    </svg>
  );
};