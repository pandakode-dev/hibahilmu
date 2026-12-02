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
    label: "Rain Drop Sensor MH-RD (4p)",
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
      lebar: 164,
      tinggi: 132,
      fungsiUtama:
        "Mendeteksi tetesan & intensitas hujan (MH-RD + LM393, 4 Pin: VCC, GND, DO, AO)",
      pins: [
        {
          idPin: "VCC",
          nomorPin: 1,
          nama: "Pin 1: VCC (+3.3V / 5V)",
          x: 116,
          y: 126,
          sisi: "bawah",
          kategori: "POWER",
          keterangan: "Catu daya positif modul komparator LM393 MH-RD",
        },
        {
          idPin: "GND",
          nomorPin: 2,
          nama: "Pin 2: GND (Ground 0V)",
          x: 126,
          y: 126,
          sisi: "bawah",
          kategori: "GND",
          keterangan: "Referensi Ground 0V ke ESP32",
        },
        {
          idPin: "DO",
          nomorPin: 3,
          nama: "Pin 3: DO (Digital Out)",
          x: 136,
          y: 126,
          sisi: "bawah",
          kategori: "GPIO",
          keterangan: "Output Digital HIGH/LOW berdasarkan trimpot sensitivitas",
        },
        {
          idPin: "AO",
          nomorPin: 4,
          nama: "Pin 4: AO (Analog Out)",
          x: 146,
          y: 126,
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
      labelParameter: "INTENSITAS HUJAN (MH-RD RAINDROPS)",
      min: 0,
      max: 100,
      step: 1,
      satuan: "%",
      defaultVal: 0,
      catatanFisik:
        "0% Cerah | 1–39% Gerimis | 40–74% Hujan Sedang | 75–100% Hujan Lebat.",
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
  // A. RAIN DROP SENSOR MH-RD + KABEL JUMPER + MODUL LM393 + ANIMASI HUJAN
  // --------------------------------------------------------------------------
  if (tipe === "rain_drop_yl83") {
    const hujan = Math.max(0, Math.min(100, nilaiSensor));
    const levelHujan: "CERAH" | "GERIMIS" | "SEDANG" | "LEBAT" =
      hujan === 0
        ? "CERAH"
        : hujan < 40
        ? "GERIMIS"
        : hujan < 75
        ? "SEDANG"
        : "LEBAT";

    const doAktif = nyala && hujan >= 40;
    const warnaJalur =
      levelHujan === "LEBAT"
        ? "#38bdf8"
        : levelHujan === "SEDANG"
        ? "#7dd3fc"
        : levelHujan === "GERIMIS"
        ? "#bae6fd"
        : "#d4d4d8";

    // Data tetesan hujan & titik percikan sesuai intensitas (Gerimis / Sedang / Lebat)
    const daftarTetes =
      levelHujan === "CERAH"
        ? []
        : levelHujan === "GERIMIS"
        ? [
            { x: 24, yHit: 62, dur: "1.4s", delay: "0s" },
            { x: 52, yHit: 86, dur: "1.6s", delay: "0.5s" },
            { x: 76, yHit: 70, dur: "1.5s", delay: "1.0s" },
          ]
        : levelHujan === "SEDANG"
        ? [
            { x: 18, yHit: 58, dur: "0.85s", delay: "0s" },
            { x: 34, yHit: 88, dur: "0.9s", delay: "0.2s" },
            { x: 48, yHit: 66, dur: "0.8s", delay: "0.4s" },
            { x: 64, yHit: 98, dur: "0.95s", delay: "0.15s" },
            { x: 78, yHit: 74, dur: "0.85s", delay: "0.55s" },
            { x: 86, yHit: 104, dur: "0.9s", delay: "0.35s" },
          ]
        : [
            { x: 14, yHit: 56, dur: "0.45s", delay: "0s" },
            { x: 22, yHit: 92, dur: "0.5s", delay: "0.1s" },
            { x: 30, yHit: 68, dur: "0.42s", delay: "0.22s" },
            { x: 38, yHit: 104, dur: "0.48s", delay: "0.05s" },
            { x: 46, yHit: 60, dur: "0.44s", delay: "0.3s" },
            { x: 54, yHit: 84, dur: "0.46s", delay: "0.18s" },
            { x: 62, yHit: 108, dur: "0.5s", delay: "0.26s" },
            { x: 70, yHit: 64, dur: "0.43s", delay: "0.08s" },
            { x: 78, yHit: 94, dur: "0.47s", delay: "0.34s" },
            { x: 84, yHit: 74, dur: "0.45s", delay: "0.14s" },
            { x: 90, yHit: 102, dur: "0.49s", delay: "0.28s" },
          ];

    return (
      <svg
        viewBox="0 0 164 132"
        className={isIkon ? "w-12 h-10" : "w-full h-full"}
      >
        <defs>
          <linearGradient id="mhrdBlackPcb" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1f2328" />
            <stop offset="100%" stopColor="#0b0d10" />
          </linearGradient>
          <linearGradient id="lm393BluePcb" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1565c0" />
            <stop offset="100%" stopColor="#0b3b75" />
          </linearGradient>
        </defs>

        {/* ================= KABEL JUMPER HITAM & PUTIH MELENGKUNG ================= */}
        {/* Kabel Putih */}
        <path
          d="M 48 30 C 42 4, 122 4, 128 38"
          fill="none"
          stroke="#f1f5f9"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Kabel Hitam */}
        <path
          d="M 54 30 C 50 8, 128 8, 134 38"
          fill="none"
          stroke="#1e293b"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Soket Jumper Hitam di Kedua Ujung */}
        <rect x="46" y="27" width="10" height="8" rx="1" fill="#09090b" stroke="#475569" strokeWidth="0.7" />
        <rect x="126" y="34" width="10" height="8" rx="1" fill="#09090b" stroke="#475569" strokeWidth="0.7" />

        {/* ================= PAPAN SENSOR HITAM MH-RD (KIRI) ================= */}
        <rect
          x="6"
          y="36"
          width="90"
          height="90"
          rx="4"
          fill="url(#mhrdBlackPcb)"
          stroke="#3f3f46"
          strokeWidth="1.4"
        />

        {/* 4 Lubang Baut Perak di Sudut PCB */}
        {[
          [12, 42],
          [90, 42],
          [12, 120],
          [90, 120],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="3.4" fill="#e4e4e7" stroke="#52525b" strokeWidth="0.7" />
            <circle cx={cx} cy={cy} r="1.9" fill="#09090b" />
          </g>
        ))}

        {/* Teks MH-RD di Kiri Atas & Header 2-Pin */}
        <text
          x="19"
          y="44"
          fontSize="6.5"
          fill="#f8fafc"
          fontFamily="monospace"
          fontWeight="bold"
        >
          MH-RD
        </text>
        <rect x="46" y="34" width="10" height="5" rx="0.8" fill="#18181b" stroke="#64748b" strokeWidth="0.6" />

        {/* Bus Bar Kiri & Kanan Jalur Perak Horizontal (Persis Foto MH-RD) */}
        <rect x="12" y="48" width="3.5" height="64" rx="0.6" fill={warnaJalur} />
        <rect x="86.5" y="48" width="3.5" height="64" rx="0.6" fill={warnaJalur} />

        {/* 10 Jalur Sisir Horizontal Saling Mengunci */}
        {Array.from({ length: 10 }).map((_, idx) => {
          const yPos = 49 + idx * 6.2;
          const dariKiri = idx % 2 === 0;
          return (
            <rect
              key={idx}
              x={dariKiri ? 15 : 21}
              y={yPos}
              width="66"
              height="3.4"
              rx="0.6"
              fill={warnaJalur}
            />
          );
        })}

        {/* Lapisan Kilau Basah Air di Papan Saat Hujan */}
        {levelHujan !== "CERAH" && (
          <rect
            x="11"
            y="47"
            width="80"
            height="66"
            rx="2"
            fill="#0ea5e9"
            opacity={
              levelHujan === "LEBAT"
                ? 0.28
                : levelHujan === "SEDANG"
                ? 0.18
                : 0.08
            }
          />
        )}

        {/* Teks "Raindrops module" di Bagian Bawah PCB Hitam */}
        <text
          x="51"
          y="122"
          textAnchor="middle"
          fontSize="6.3"
          fill="#f4f4f5"
          fontFamily="sans-serif"
          fontWeight="bold"
        >
          Raindrops module
        </text>

        {/* ================= MODUL KOMPARATOR BIRU LM393 (KANAN) ================= */}
        <rect
          x="108"
          y="42"
          width="46"
          height="74"
          rx="3"
          fill="url(#lm393BluePcb)"
          stroke="#60a5fa"
          strokeWidth="1.2"
        />

        {/* Header 2-Pin Atas Modul Biru */}
        <rect x="125" y="40" width="12" height="5" rx="0.8" fill="#09090b" />

        {/* Trimpot Biru Kotak + Sekrup Silang Perak */}
        <rect
          x="128"
          y="50"
          width="21"
          height="21"
          rx="1.5"
          fill="#0284c7"
          stroke="#93c5fd"
          strokeWidth="1"
        />
        <circle cx="138.5" cy="60.5" r="5.5" fill="#e2e8f0" stroke="#475569" strokeWidth="0.7" />
        <line x1="135" y1="60.5" x2="142" y2="60.5" stroke="#334155" strokeWidth="1.6" />
        <line x1="138.5" y1="57" x2="138.5" y2="64" stroke="#334155" strokeWidth="1.6" />

        {/* IC Komparator LM393 Hitam di Kiri Trimpot */}
        <rect x="112" y="54" width="12" height="14" rx="1" fill="#09090b" stroke="#52525b" strokeWidth="0.6" />
        {[56, 59, 62, 65].map((yPin, i) => (
          <g key={i}>
            <rect x="110.2" y={yPin} width="1.8" height="1.4" fill="#cbd5e1" />
            <rect x="124" y={yPin} width="1.8" height="1.4" fill="#cbd5e1" />
          </g>
        ))}

        {/* Lubang Baut Perak Modul Biru */}
        <circle cx="131" cy="84" r="5.2" fill="#e2e8f0" stroke="#475569" strokeWidth="0.8" />
        <circle cx="131" cy="84" r="3.2" fill="#0f172a" />

        {/* PWR-LED (Hijau) & DO-LED (Merah Menyala Saat Hujan) */}
        <rect x="145" y="79" width="4" height="6" rx="0.8" fill="#22c55e" />
        <rect
          x="113"
          y="79"
          width="4"
          height="6"
          rx="0.8"
          fill={doAktif ? "#ef4444" : "#450a0a"}
        />
        {doAktif && (
          <circle cx="115" cy="82" r="5" fill="#ef4444" opacity="0.45" />
        )}
        <text x="115" y="92" textAnchor="middle" fontSize="4.2" fill="#e2e8f0" fontFamily="monospace">DO</text>
        <text x="147" y="92" textAnchor="middle" fontSize="4.2" fill="#86efac" fontFamily="monospace">PWR</text>

        {/* Header 4-Pin Hitam di Bawah Modul Biru + 4 Kaki Logam */}
        <rect x="112" y="106" width="38" height="7" rx="1" fill="#09090b" />
        {[
          { x: 116, lbl: "VCC", clr: "#fca5a5" },
          { x: 126, lbl: "GND", clr: "#cbd5e1" },
          { x: 136, lbl: "DO", clr: "#fde047" },
          { x: 146, lbl: "AO", clr: "#7dd3fc" },
        ].map((p, i) => (
          <g key={i}>
            <line x1={p.x} y1="113" x2={p.x} y2="124" stroke="#e2e8f0" strokeWidth="1.9" />
            <text x={p.x} y="103" textAnchor="middle" fontSize="4.6" fill={p.clr} fontFamily="monospace" fontWeight="bold">
              {p.lbl}
            </text>
          </g>
        ))}

        {/* ================= ANIMASI TETESAN & PERCIKAN HUJAN ================= */}
        {!isIkon && levelHujan !== "CERAH" && (
          <g pointerEvents="none">
            {daftarTetes.map((t, idx) => (
              <g key={idx}>
                {/* Garis Tetesan Air Jatuh dari Atas */}
                <line
                  x1={t.x}
                  y1={24}
                  x2={t.x - (levelHujan === "LEBAT" ? 3 : 1)}
                  y2={levelHujan === "LEBAT" ? 34 : 30}
                  stroke="#7dd3fc"
                  strokeWidth={levelHujan === "LEBAT" ? "1.8" : "1.2"}
                  strokeLinecap="round"
                >
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    from="0 0"
                    to={`0 ${t.yHit - 30}`}
                    dur={t.dur}
                    begin={t.delay}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;0.95;0.95;0"
                    dur={t.dur}
                    begin={t.delay}
                    repeatCount="indefinite"
                  />
                </line>

                {/* Riak Percikan Air (Splash Ripple) Saat Tetesan Mengenai Papan MH-RD */}
                <circle
                  cx={t.x}
                  cy={t.yHit}
                  r="1"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.2"
                >
                  <animate
                    attributeName="r"
                    values={
                      levelHujan === "LEBAT"
                        ? "1;9"
                        : levelHujan === "SEDANG"
                        ? "1;7"
                        : "1;5"
                    }
                    dur={t.dur}
                    begin={t.delay}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;0.9;0"
                    dur={t.dur}
                    begin={t.delay}
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Titik Cipratan Memantul ke Atas (Untuk Sedang & Lebat) */}
                {levelHujan !== "GERIMIS" && (
                  <g>
                    <circle cx={t.x - 3} cy={t.yHit - 2} r="1.2" fill="#bae6fd">
                      <animate
                        attributeName="cy"
                        values={`${t.yHit};${t.yHit - 6};${t.yHit}`}
                        dur={t.dur}
                        begin={t.delay}
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0;0.9;0"
                        dur={t.dur}
                        begin={t.delay}
                        repeatCount="indefinite"
                      />
                    </circle>
                    <circle cx={t.x + 3} cy={t.yHit - 2} r="1.2" fill="#e0f2fe">
                      <animate
                        attributeName="cy"
                        values={`${t.yHit};${t.yHit - 5};${t.yHit}`}
                        dur={t.dur}
                        begin={t.delay}
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0;0.9;0"
                        dur={t.dur}
                        begin={t.delay}
                        repeatCount="indefinite"
                      />
                    </circle>
                  </g>
                )}
              </g>
            ))}

            {/* Badge Status Intensitas Hujan (GERIMIS / SEDANG / LEBAT) */}
            <rect
              x="12"
              y="14"
              width="48"
              height="12"
              rx="4"
              fill={
                levelHujan === "LEBAT"
                  ? "#0284c7"
                  : levelHujan === "SEDANG"
                  ? "#0369a1"
                  : "#1e293b"
              }
              stroke="#7dd3fc"
              strokeWidth="0.8"
            />
            <text
              x="36"
              y="22.5"
              textAnchor="middle"
              fontSize="5.8"
              fill="#f0f9ff"
              fontFamily="monospace"
              fontWeight="bold"
            >
              {levelHujan} {hujan}%
            </text>
          </g>
        )}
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