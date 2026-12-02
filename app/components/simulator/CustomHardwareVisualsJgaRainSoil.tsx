"use client";

import React from "react";
import { TitikPinFisik } from "./pinoutDefinitions";

export const DAFTAR_TIPE_CUSTOM_BARU = [
  "rain_drop_yl83",
  "capacitive_soil_v12",
  "motor_jga25_370",
] as const;

export const PALET_CUSTOM_3_HARDWARE: {
  tipe: string;
  label: string;
  kategori: string;
  subKategoriSensor?: string;
  defaultSensor?: number;
  defaultResistor?: number;
}[] = [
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
// 1. DEFINISI PINOUT FISIK SESUAI JUMLAH & POSISI KAKI ASLI (4-PIN, 3-PIN, 6-PIN)
// ============================================================================
export function ambilLayoutCustomHardware(tipe: string): {
  lebar: number;
  tinggi: number;
  fungsiUtama: string;
  pins: TitikPinFisik[];
} | null {
  if (tipe === "rain_drop_yl83") {
    return {
      lebar: 156,
      tinggi: 128,
      fungsiUtama:
        "Mendeteksi tetesan dan intensitas air hujan (YL-83 + LM393, 4 Pin Kanan: Vcc, Gnd, DO, AO)",
      pins: [
        {
          idPin: "VCC",
          nomorPin: 1,
          nama: "Pin 1: Vcc (+3.3V / 5V)",
          x: 150,
          y: 88,
          sisi: "kanan",
          kategori: "POWER",
          keterangan: "Catu daya positif modul komparator LM393 YL-83",
        },
        {
          idPin: "GND",
          nomorPin: 2,
          nama: "Pin 2: Gnd (Ground 0V)",
          x: 150,
          y: 97,
          sisi: "kanan",
          kategori: "GND",
          keterangan: "Referensi Ground 0V ke ESP32",
        },
        {
          idPin: "DO",
          nomorPin: 3,
          nama: "Pin 3: DO (Digital Out)",
          x: 150,
          y: 106,
          sisi: "kanan",
          kategori: "GPIO",
          keterangan: "Output Digital HIGH/LOW berdasarkan trimpot sensitivitas",
        },
        {
          idPin: "AO",
          nomorPin: 4,
          nama: "Pin 4: AO (Analog Out)",
          x: 150,
          y: 115,
          sisi: "kanan",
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
      fungsiUtama:
        "Mengukur kelembapan tanah anti-korosi secara kapasitif (3 Pin: GND, VCC, AOUT)",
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
      fungsiUtama:
        "Motor DC Gearbox 6V 130RPM + Hall Encoder 6-Pin untuk pompa/penggerak irigasi",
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
      punyaSlider: true,
      labelParameter: "INTENSITAS HUJAN (RAIN DROP YL-83)",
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
      punyaSlider: true,
      labelParameter: "KELEMBAPAN TANAH (CAPACITIVE SOIL v1.2)",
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
      punyaSlider: true,
      labelParameter: "KECEPATAN MOTOR DC GEARBOX JGA25-370",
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
  // A. RAIN DROP SENSOR YL-83 + MODUL BIRU LM393 (PERSIS FOTO REFERENSI)
  // --------------------------------------------------------------------------
  if (tipe === "rain_drop_yl83") {
    const hujanPersen = Math.max(0, Math.min(100, nilaiSensor));
    const sedangHujan = nyala && hujanPersen >= 40;
    const warnaJalur = sedangHujan ? "#7dd3fc" : "#d4d4d8";

    return (
      <svg
        viewBox="0 0 156 128"
        className={isIkon ? "w-12 h-10" : "w-full h-full"}
      >
        <defs>
          <linearGradient id="pcbHitamYl83" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e2022" />
            <stop offset="100%" stopColor="#0f1113" />
          </linearGradient>
          <linearGradient id="pcbBiruLm393" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0c4a8a" />
            <stop offset="100%" stopColor="#082f5e" />
          </linearGradient>
        </defs>

        {/* ================= PAPAN SENSOR HITAM YL-83 (ATAS) ================= */}
        <rect
          x="10"
          y="4"
          width="114"
          height="68"
          rx="6"
          fill="url(#pcbHitamYl83)"
          stroke="#3f3f46"
          strokeWidth="1.4"
        />

        {/* 4 Lubang Baut Pojok Berbingkai Perak */}
        {[
          [16, 10],
          [118, 10],
          [16, 66],
          [118, 66],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="3.6" fill="#e4e4e7" stroke="#52525b" strokeWidth="0.7" />
            <circle cx={cx} cy={cy} r="2.1" fill="#09090b" />
          </g>
        ))}

        {/* Bus Bar Atas & Bawah Jalur Perak YL-83 */}
        <path
          d="M 22 8 L 111 8 L 111 11.5 L 22 11.5 Z"
          fill={warnaJalur}
        />
        <path
          d="M 14 15 L 17.5 15 L 17.5 60 L 24 65 L 111 65 L 111 68.5 L 22 68.5 L 14 61.5 Z"
          fill={warnaJalur}
        />

        {/* Jalur Sisir Vertikal Saling Mengunci (Interdigitated Comb Traces) */}
        {Array.from({ length: 14 }).map((_, idx) => {
          const xPos = 22 + idx * 6.4;
          const dariAtas = idx % 2 === 0;
          return (
            <rect
              key={idx}
              x={xPos}
              y={dariAtas ? 11 : 15}
              width="3.6"
              height={dariAtas ? 49 : 50}
              rx="0.6"
              fill={warnaJalur}
            />
          );
        })}

        {/* Teks Vertikal YL-83 & 雨滴模块 di Sisi Kanan Papan Hitam */}
        <text
          x="116"
          y="23"
          textAnchor="middle"
          fontSize="6.2"
          fill="#f4f4f5"
          fontFamily="monospace"
          fontWeight="bold"
          transform="rotate(90 116 23)"
        >
          YL-83
        </text>
        <text
          x="116"
          y="53"
          textAnchor="middle"
          fontSize="5.2"
          fill="#d4d4d8"
          fontFamily="sans-serif"
          transform="rotate(90 116 53)"
        >
          雨滴模块
        </text>

        {/* Header 2-Pin Hitam Menjorok ke Kanan pada Papan YL-83 */}
        <rect x="119" y="33" width="6" height="10" rx="1" fill="#09090b" stroke="#52525b" strokeWidth="0.7" />
        <line x1="125" y1="36" x2="135" y2="36" stroke="#d4d4d8" strokeWidth="1.6" />
        <line x1="125" y1="40" x2="135" y2="40" stroke="#d4d4d8" strokeWidth="1.6" />

        {/* Tetesan Air Hujan Transparan Saat Hujan >= 40% */}
        {sedangHujan && (
          <g>
            <circle cx="40" cy="28" r="5" fill="#0ea5e9" opacity="0.82" />
            <circle cx="38.5" cy="26.5" r="1.4" fill="#e0f2fe" />
            <circle cx="72" cy="44" r="6" fill="#38bdf8" opacity="0.82" />
            <circle cx="70" cy="42" r="1.6" fill="#e0f2fe" />
            <circle cx="94" cy="24" r="4.2" fill="#0284c7" opacity="0.85" />
          </g>
        )}

        {/* Kabel Penghubung dari 2-Pin Kanan YL-83 ke 2-Pin Kiri Modul LM393 */}
        <path
          d="M 135 36 L 141 36 L 141 77 L 30 77 L 30 96 L 44 96"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="1.3"
          strokeDasharray="3 1.5"
        />
        <path
          d="M 135 40 L 145 40 L 145 80 L 34 80 L 34 102 L 44 102"
          fill="none"
          stroke="#ef4444"
          strokeWidth="1.3"
          strokeDasharray="3 1.5"
        />

        {/* ================= MODUL KOMPARATOR BIRU LM393 (BAWAH) ================= */}
        {/* 2-Pin Header Kiri Modul Biru (Sensor Board + / -) */}
        <line x1="44" y1="96" x2="54" y2="96" stroke="#cbd5e1" strokeWidth="1.6" />
        <line x1="44" y1="102" x2="54" y2="102" stroke="#cbd5e1" strokeWidth="1.6" />

        {/* PCB Biru Utama */}
        <rect
          x="54"
          y="82"
          width="74"
          height="40"
          rx="2.5"
          fill="url(#pcbBiruLm393)"
          stroke="#3b82f6"
          strokeWidth="1.2"
        />

        {/* Konektor Hitam 2-Pin di Tepi Kiri PCB Biru */}
        <rect x="54" y="93" width="6" height="12" rx="1" fill="#09090b" />

        {/* 4 Deret Komponen SMD (Resistor & Kapasitor) di Sebelah Kiri Trimpot */}
        {[86, 94, 102, 110].map((yPos, idx) => (
          <g key={idx}>
            <rect x="64" y={yPos} width="8" height="4.5" rx="0.7" fill="#d4d4d8" />
            <rect x="66" y={yPos + 0.5} width="4" height="3.5" fill={idx === 1 || idx === 2 ? "#18181b" : "#a16207"} />
          </g>
        ))}

        {/* Trimpot Biru Kotak Sensitivity Adjustment + Sekrup Silang Perak */}
        <rect
          x="76"
          y="85"
          width="17"
          height="17"
          rx="1.5"
          fill="#0284c7"
          stroke="#7dd3fc"
          strokeWidth="0.9"
        />
        <circle cx="84.5" cy="93.5" r="5" fill="#cbd5e1" stroke="#475569" strokeWidth="0.7" />
        <line x1="81.5" y1="93.5" x2="87.5" y2="93.5" stroke="#334155" strokeWidth="1.5" />
        <line x1="84.5" y1="90.5" x2="84.5" y2="96.5" stroke="#334155" strokeWidth="1.5" />

        {/* Chip IC LM393 8-Pin Hitam di Bawah Trimpot */}
        <rect x="78" y="106" width="13" height="10" rx="1" fill="#09090b" stroke="#52525b" strokeWidth="0.6" />
        {[79.5, 82.5, 85.5, 88.5].map((xPin, idx) => (
          <g key={idx}>
            <rect x={xPin} y="104.2" width="1.5" height="1.8" fill="#cbd5e1" />
            <rect x={xPin} y="116" width="1.5" height="1.8" fill="#cbd5e1" />
          </g>
        ))}

        {/* Lubang Baut Perak di Tengah Kanan PCB Biru */}
        <circle cx="101.5" cy="102" r="5" fill="#e2e8f0" stroke="#475569" strokeWidth="0.8" />
        <circle cx="101.5" cy="102" r="3.1" fill="#0f172a" />

        {/* 2 LED Indikator SMD (Power Hijau & DO Merah Saat Hujan) */}
        <rect x="108.5" y="88" width="3.5" height="5" rx="0.6" fill="#22c55e" />
        <rect
          x="108.5"
          y="111"
          width="3.5"
          height="5"
          rx="0.6"
          fill={sedangHujan ? "#ef4444" : "#450a0a"}
        />

        {/* Header 4-Pin Hitam di Sisi Kanan PCB Biru (Vcc, Gnd, DO, AO) */}
        <rect x="121" y="84" width="7" height="35" rx="1" fill="#09090b" stroke="#3f3f46" strokeWidth="0.7" />

        {/* 4 Batang Pin Logam Menjorok ke Kanan + Label Persis Foto */}
        {[
          { y: 88, label: "Vcc", warna: "#fca5a5" },
          { y: 97, label: "Gnd", warna: "#cbd5e1" },
          { y: 106, label: "DO", warna: "#fde047" },
          { y: 115, label: "AO", warna: "#7dd3fc" },
        ].map((p, idx) => (
          <g key={idx}>
            <line x1="128" y1={p.y} x2="148" y2={p.y} stroke="#e2e8f0" strokeWidth="1.8" />
            <text
              x="138"
              y={p.y - 2}
              textAnchor="middle"
              fontSize="5.2"
              fill={p.warna}
              fontFamily="monospace"
              fontWeight="bold"
            >
              {p.label}
            </text>
          </g>
        ))}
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
        <path
          d="M 59 5 L 86 24 L 86 84 L 98 84 L 98 110 L 20 110 L 20 84 L 32 84 L 32 24 Z"
          fill="#0f172a"
          stroke={kering ? "#f59e0b" : "#38bdf8"}
          strokeWidth="1.8"
        />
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
        <rect x="24" y="88" width="70" height="16" rx="2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
        <rect x="29" y="92" width="6" height="8" fill="#0f172a" />
        <rect x="56" y="92" width="6" height="8" fill="#ef4444" />
        <rect x="83" y="92" width="6" height="8" fill="#eab308" />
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
      <rect x="20" y="22" width="10" height="40" rx="2" fill="#b91c1c" stroke="#fca5a5" strokeWidth="1" />
      <rect x="9" y="30" width="11" height="24" rx="2" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
      <rect x="14" y="75" width="124" height="24" rx="3" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.2" />
      <line x1="20" y1="64" x2="20" y2="75" stroke="#ef4444" strokeWidth="2.5" />
      <line x1="42" y1="64" x2="42" y2="75" stroke="#0f172a" strokeWidth="2.5" />
      <line x1="64" y1="64" x2="64" y2="75" stroke="#eab308" strokeWidth="2.5" />
      <line x1="86" y1="64" x2="86" y2="75" stroke="#22c55e" strokeWidth="2.5" />
      <line x1="108" y1="64" x2="108" y2="75" stroke="#3b82f6" strokeWidth="2.5" />
      <line x1="130" y1="64" x2="130" y2="75" stroke="#94a3b8" strokeWidth="2.5" />
      <text x="20" y="90" textAnchor="middle" fontSize="6" fill="#dc2626" fontFamily="monospace" fontWeight="bold">M1</text>
      <text x="42" y="90" textAnchor="middle" fontSize="5.5" fill="#0f172a" fontFamily="monospace" fontWeight="bold">GND</text>
      <text x="64" y="90" textAnchor="middle" fontSize="6" fill="#a16207" fontFamily="monospace" fontWeight="bold">C1</text>
      <text x="86" y="90" textAnchor="middle" fontSize="6" fill="#15803d" fontFamily="monospace" fontWeight="bold">C2</text>
      <text x="108" y="90" textAnchor="middle" fontSize="5.5" fill="#1d4ed8" fontFamily="monospace" fontWeight="bold">VCC</text>
      <text x="130" y="90" textAnchor="middle" fontSize="6" fill="#475569" fontFamily="monospace" fontWeight="bold">M2</text>
    </svg>
  );
};