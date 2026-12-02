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
      lebar: 164,
      tinggi: 122,
      fungsiUtama:
        "Motor DC Gearbox JGA25-370 (6V 130RPM) + Hall Encoder 6-Pin untuk pompa/penggerak irigasi",
      pins: [
        {
          idPin: "M1",
          nomorPin: 1,
          nama: "Pin 1: M1 / Motor+ (Kabel Merah)",
          x: 24,
          y: 116,
          sisi: "bawah",
          kategori: "POWER",
          keterangan: "Catu daya Motor DC (+) 6V-12V / Output Driver / GPIO32",
        },
        {
          idPin: "ENC_GND",
          nomorPin: 2,
          nama: "Pin 2: Encoder GND (Kabel Hitam)",
          x: 46,
          y: 116,
          sisi: "bawah",
          kategori: "GND",
          keterangan: "Ground sensor Hall Encoder (0V)",
        },
        {
          idPin: "ENC_A",
          nomorPin: 3,
          nama: "Pin 3: Encoder C1 / Phase A (Kabel Kuning)",
          x: 68,
          y: 116,
          sisi: "bawah",
          kategori: "GPIO",
          keterangan: "Pulsa kecepatan putaran Hall Phase A -> ke GPIO18 ESP32",
        },
        {
          idPin: "ENC_B",
          nomorPin: 4,
          nama: "Pin 4: Encoder C2 / Phase B (Kabel Hijau)",
          x: 90,
          y: 116,
          sisi: "bawah",
          kategori: "GPIO",
          keterangan: "Pulsa arah putaran Hall Phase B -> ke GPIO19 ESP32",
        },
        {
          idPin: "ENC_VCC",
          nomorPin: 5,
          nama: "Pin 5: Encoder VCC (Kabel Biru +3.3V/5V)",
          x: 112,
          y: 116,
          sisi: "bawah",
          kategori: "POWER",
          keterangan: "Catu daya sirkuit Hall Encoder 3.3V / 5V",
        },
        {
          idPin: "M2",
          nomorPin: 6,
          nama: "Pin 6: M2 / Motor- (Kabel Putih)",
          x: 134,
          y: 116,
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

        <path
          d="M 48 30 C 42 4, 122 4, 128 38"
          fill="none"
          stroke="#f1f5f9"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M 54 30 C 50 8, 128 8, 134 38"
          fill="none"
          stroke="#1e293b"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <rect x="46" y="27" width="10" height="8" rx="1" fill="#09090b" stroke="#475569" strokeWidth="0.7" />
        <rect x="126" y="34" width="10" height="8" rx="1" fill="#09090b" stroke="#475569" strokeWidth="0.7" />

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

        <text x="19" y="44" fontSize="6.5" fill="#f8fafc" fontFamily="monospace" fontWeight="bold">
          MH-RD
        </text>
        <rect x="46" y="34" width="10" height="5" rx="0.8" fill="#18181b" stroke="#64748b" strokeWidth="0.6" />

        <rect x="12" y="48" width="3.5" height="64" rx="0.6" fill={warnaJalur} />
        <rect x="86.5" y="48" width="3.5" height="64" rx="0.6" fill={warnaJalur} />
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

        {levelHujan !== "CERAH" && (
          <rect
            x="11"
            y="47"
            width="80"
            height="66"
            rx="2"
            fill="#0ea5e9"
            opacity={levelHujan === "LEBAT" ? 0.28 : levelHujan === "SEDANG" ? 0.18 : 0.08}
          />
        )}

        <text x="51" y="122" textAnchor="middle" fontSize="6.3" fill="#f4f4f5" fontFamily="sans-serif" fontWeight="bold">
          Raindrops module
        </text>

        <rect x="108" y="42" width="46" height="74" rx="3" fill="url(#lm393BluePcb)" stroke="#60a5fa" strokeWidth="1.2" />
        <rect x="125" y="40" width="12" height="5" rx="0.8" fill="#09090b" />
        <rect x="128" y="50" width="21" height="21" rx="1.5" fill="#0284c7" stroke="#93c5fd" strokeWidth="1" />
        <circle cx="138.5" cy="60.5" r="5.5" fill="#e2e8f0" stroke="#475569" strokeWidth="0.7" />
        <line x1="135" y1="60.5" x2="142" y2="60.5" stroke="#334155" strokeWidth="1.6" />
        <line x1="138.5" y1="57" x2="138.5" y2="64" stroke="#334155" strokeWidth="1.6" />

        <rect x="112" y="54" width="12" height="14" rx="1" fill="#09090b" stroke="#52525b" strokeWidth="0.6" />
        {[56, 59, 62, 65].map((yPin, i) => (
          <g key={i}>
            <rect x="110.2" y={yPin} width="1.8" height="1.4" fill="#cbd5e1" />
            <rect x="124" y={yPin} width="1.8" height="1.4" fill="#cbd5e1" />
          </g>
        ))}

        <circle cx="131" cy="84" r="5.2" fill="#e2e8f0" stroke="#475569" strokeWidth="0.8" />
        <circle cx="131" cy="84" r="3.2" fill="#0f172a" />

        <rect x="145" y="79" width="4" height="6" rx="0.8" fill="#22c55e" />
        <rect x="113" y="79" width="4" height="6" rx="0.8" fill={doAktif ? "#ef4444" : "#450a0a"} />
        {doAktif && <circle cx="115" cy="82" r="5" fill="#ef4444" opacity="0.45" />}
        <text x="115" y="92" textAnchor="middle" fontSize="4.2" fill="#e2e8f0" fontFamily="monospace">DO</text>
        <text x="147" y="92" textAnchor="middle" fontSize="4.2" fill="#86efac" fontFamily="monospace">PWR</text>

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

        {!isIkon && levelHujan !== "CERAH" && (
          <g pointerEvents="none">
            {daftarTetes.map((t, idx) => (
              <g key={idx}>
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

                <circle cx={t.x} cy={t.yHit} r="1" fill="none" stroke="#38bdf8" strokeWidth="1.2">
                  <animate
                    attributeName="r"
                    values={levelHujan === "LEBAT" ? "1;9" : levelHujan === "SEDANG" ? "1;7" : "1;5"}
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
                      <animate attributeName="opacity" values="0;0.9;0" dur={t.dur} begin={t.delay} repeatCount="indefinite" />
                    </circle>
                    <circle cx={t.x + 3} cy={t.yHit - 2} r="1.2" fill="#e0f2fe">
                      <animate
                        attributeName="cy"
                        values={`${t.yHit};${t.yHit - 5};${t.yHit}`}
                        dur={t.dur}
                        begin={t.delay}
                        repeatCount="indefinite"
                      />
                      <animate attributeName="opacity" values="0;0.9;0" dur={t.dur} begin={t.delay} repeatCount="indefinite" />
                    </circle>
                  </g>
                )}
              </g>
            ))}

            <rect
              x="12"
              y="14"
              width="48"
              height="12"
              rx="4"
              fill={levelHujan === "LEBAT" ? "#0284c7" : levelHujan === "SEDANG" ? "#0369a1" : "#1e293b"}
              stroke="#7dd3fc"
              strokeWidth="0.8"
            />
            <text x="36" y="22.5" textAnchor="middle" fontSize="5.8" fill="#f0f9ff" fontFamily="monospace" fontWeight="bold">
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
      <svg viewBox="0 0 118 124" className={isIkon ? "w-11 h-10" : "w-full h-full"}>
        <path
          d="M 59 5 L 86 24 L 86 84 L 98 84 L 98 110 L 20 110 L 20 84 L 32 84 L 32 24 Z"
          fill="#0f172a"
          stroke={kering ? "#f59e0b" : "#38bdf8"}
          strokeWidth="1.8"
        />
        <rect x="39" y="25" width="40" height="55" rx="3" fill="#1e293b" stroke="#475569" strokeWidth="1" />
        <rect
          x="40"
          y={80 - Math.round((lembap / 100) * 54)}
          width="38"
          height={Math.round((lembap / 100) * 54)}
          rx="2"
          fill={kering ? "#ef4444" : "#0ea5e9"}
          opacity="0.7"
        />
        <text x="59" y="44" textAnchor="middle" fontSize="6.5" fill="#f8fafc" fontFamily="monospace" fontWeight="bold">
          Capacitive
        </text>
        <text x="59" y="54" textAnchor="middle" fontSize="6" fill="#cbd5e1" fontFamily="monospace">
          Soil v1.2
        </text>
        <text x="59" y="70" textAnchor="middle" fontSize="9" fill={kering ? "#fde047" : "#bae6fd"} fontFamily="monospace" fontWeight="bold">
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
  // C. MOTOR DC GEARBOX JGA25-370 (PERSIS FOTO + ANIMASI PUTARAN POROS & ENCODER)
  // --------------------------------------------------------------------------
  const rpmAktual = Math.max(0, Math.min(130, nilaiSensor ?? 130));
  const sedangBerputar = nyala && rpmAktual > 0;
  // Semakin tinggi RPM, semakin cepat durasi rotasi (130 RPM -> 0.38s, 30 RPM -> 1.5s)
  const durasiPutar = `${Math.max(0.35, +(50 / Math.max(20, rpmAktual)).toFixed(2))}s`;

  return (
    <svg
      viewBox="0 0 164 122"
      className={isIkon ? "w-12 h-10" : "w-full h-full"}
    >
      <defs>
        {/* Gradien Logam Silinder 3D untuk Bodi Motor & Gearbox */}
        <linearGradient id="jgaMetalBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="22%" stopColor="#f1f5f9" />
          <stop offset="48%" stopColor="#cbd5e1" />
          <stop offset="78%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="jgaGearboxHead" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="25%" stopColor="#e2e8f0" />
          <stop offset="55%" stopColor="#94a3b8" />
          <stop offset="85%" stopColor="#475569" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id="jgaShaftMetal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="40%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>

      {/* ================= CAKRAM MAGNET ENCODER HITAM (KIRI BELAKANG) ================= */}
      <g>
        <ellipse cx="14" cy="44" rx="7" ry="15" fill="#18181b" stroke="#52525b" strokeWidth="1.1" />
        <ellipse cx="12" cy="44" rx="5.5" ry="12" fill="#27272a" />
        {/* Titik Penanda Putaran pada Cakram Magnet Encoder */}
        <g>
          <circle cx="12" cy="36" r="1.5" fill={sedangBerputar ? "#38bdf8" : "#71717a"} />
          <circle cx="12" cy="52" r="1.5" fill={sedangBerputar ? "#34d399" : "#52525b"} />
          <circle cx="12" cy="44" r="2" fill="#d4d4d8" />
          {sedangBerputar && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 12 44"
              to="360 12 44"
              dur={durasiPutar}
              repeatCount="indefinite"
            />
          )}
        </g>
      </g>

      {/* ================= PCB MERAH HALL ENCODER (BELAKANG MOTOR) ================= */}
      <rect
        x="20"
        y="21"
        width="10"
        height="46"
        rx="2.5"
        fill="#b91c1c"
        stroke="#fca5a5"
        strokeWidth="0.9"
      />
      {/* Komponen Sensor Hall Kecil di PCB Merah */}
      <rect x="21.5" y="25" width="4" height="5" rx="0.6" fill="#0f172a" />
      <circle
        cx="25"
        cy="36"
        r="1.8"
        fill={sedangBerputar ? "#4ade80" : "#450a0a"}
      />

      {/* ================= BODI UTAMA MOTOR DC SILINDER PERAK ================= */}
      <rect
        x="30"
        y="21"
        width="64"
        height="46"
        rx="3"
        fill="url(#jgaMetalBody)"
        stroke="#475569"
        strokeWidth="1.2"
      />
      {/* Celah Ventilasi Atas Bodi Motor (Sesuai Foto Asli) */}
      <rect x="48" y="24" width="22" height="3.2" rx="1.5" fill="#334155" />

      {/* Stiker Kertas Putih Melingkar Bertuliskan SKUB6767 / JGA25-370 / DC6V 130RPM */}
      <rect
        x="39"
        y="29"
        width="48"
        height="34"
        rx="2"
        fill="#f8fafc"
        stroke="#cbd5e1"
        strokeWidth="0.8"
      />
      <text
        x="63"
        y="37.5"
        textAnchor="middle"
        fontSize="5.4"
        fill="#334155"
        fontFamily="monospace"
        fontWeight="bold"
      >
        SKUB6767
      </text>
      <text
        x="63"
        y="46.5"
        textAnchor="middle"
        fontSize="6.8"
        fill="#0f172a"
        fontFamily="monospace"
        fontWeight="bold"
      >
        JGA25-370
      </text>
      <text
        x="63"
        y="54.5"
        textAnchor="middle"
        fontSize="5.4"
        fill="#1e293b"
        fontFamily="monospace"
        fontWeight="bold"
      >
        DC6V 130RPM
      </text>
      <text
        x="63"
        y="61"
        textAnchor="middle"
        fontSize="4.8"
        fill={sedangBerputar ? "#059669" : "#64748b"}
        fontFamily="monospace"
        fontWeight="bold"
      >
        {sedangBerputar ? `● RUN ${rpmAktual}RPM` : "○ STANDBY"}
      </text>

      {/* ================= KEPALA GEARBOX LOGAM 2-SEKAT (KANAN) ================= */}
      <rect
        x="94"
        y="18"
        width="40"
        height="52"
        rx="4"
        fill="url(#jgaGearboxHead)"
        stroke="#475569"
        strokeWidth="1.2"
      />
      {/* Garis Sambungan Sekat Gearbox */}
      <line x1="108" y1="18" x2="108" y2="70" stroke="#334155" strokeWidth="1.3" />
      <line x1="126" y1="18" x2="126" y2="70" stroke="#334155" strokeWidth="1.2" />
      {/* Boss Dudukan Poros Depan */}
      <rect x="134" y="34" width="4" height="20" rx="1" fill="#94a3b8" stroke="#475569" strokeWidth="0.8" />

      {/* ================= POROS D-SHAFT & ANIMASI BERPUTAR REAL-TIME ================= */}
      <rect
        x="138"
        y="40"
        width="18"
        height="8"
        rx="1.5"
        fill="url(#jgaShaftMetal)"
        stroke="#475569"
        strokeWidth="0.9"
      />
      {/* Garis Kilau Ulir Bergerak di Poros Saat Berputar */}
      {sedangBerputar && (
        <g>
          <line x1="140" y1="42" x2="154" y2="42" stroke="#38bdf8" strokeWidth="1.3" strokeDasharray="3 3">
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="12"
              dur={durasiPutar}
              repeatCount="indefinite"
            />
          </line>
          <line x1="140" y1="46" x2="154" y2="46" stroke="#0284c7" strokeWidth="1.1" strokeDasharray="3 3">
            <animate
              attributeName="stroke-dashoffset"
              from="6"
              to="18"
              dur={durasiPutar}
              repeatCount="indefinite"
            />
          </line>
        </g>
      )}

      {/* Rotor Indikator Putaran pada Ujung Poros (Berputar Halus Saat ON) */}
      <g>
        <circle
          cx="151"
          cy="44"
          r="9.5"
          fill="none"
          stroke={sedangBerputar ? "#38bdf8" : "#475569"}
          strokeWidth={sedangBerputar ? "1.8" : "1"}
          strokeDasharray="6 4"
          opacity={sedangBerputar ? 0.95 : 0.45}
        />
        {/* 3 Baling Penanda Rotasi Poros */}
        <line x1="151" y1="36" x2="151" y2="52" stroke={sedangBerputar ? "#34d399" : "#94a3b8"} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="144" y1="40" x2="158" y2="48" stroke={sedangBerputar ? "#38bdf8" : "#94a3b8"} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="144" y1="48" x2="158" y2="40" stroke={sedangBerputar ? "#fde047" : "#94a3b8"} strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="151" cy="44" r="2.2" fill="#f8fafc" stroke="#0f172a" strokeWidth="0.7" />
        {sedangBerputar && (
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 151 44"
            to="360 151 44"
            dur={durasiPutar}
            repeatCount="indefinite"
          />
        )}
      </g>

      {/* Badge Kecepatan RPM di Atas Gearbox Saat Menyala */}
      {sedangBerputar && !isIkon && (
        <g>
          <rect x="108" y="2" width="52" height="12" rx="4" fill="#065f46" stroke="#34d399" strokeWidth="0.8" />
          <text x="134" y="10.2" textAnchor="middle" fontSize="5.8" fill="#ecfdf5" fontFamily="monospace" fontWeight="bold">
            ↻ {rpmAktual} RPM
          </text>
        </g>
      )}

      {/* ================= KONEKTOR JST PUTIH 6-PIN + 6 KABEL WARNA ASLI ================= */}
      {/* Blok Konektor JST Putih di Bawah PCB Merah (Sesuai Foto) */}
      <rect x="20" y="64" width="14" height="15" rx="2" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1" />

      {/* 6 Kabel Melengkung dari Konektor JST ke Baris 6 Pin Bawah */}
      <path d="M 22 76 C 22 86, 24 88, 24 96" fill="none" stroke="#ef4444" strokeWidth="2.4" />
      <path d="M 24 76 C 32 86, 46 86, 46 96" fill="none" stroke="#18181b" strokeWidth="2.4" />
      <path d="M 26 76 C 42 84, 68 85, 68 96" fill="none" stroke="#eab308" strokeWidth="2.4" />
      <path d="M 28 76 C 54 83, 90 84, 90 96" fill="none" stroke="#22c55e" strokeWidth="2.4" />
      <path d="M 30 76 C 68 82, 112 83, 112 96" fill="none" stroke="#3b82f6" strokeWidth="2.4" />
      <path d="M 32 76 C 82 81, 134 82, 134 96" fill="none" stroke="#e2e8f0" strokeWidth="2.4" />

      {/* Header Terminal 6-Pin Bawah + Label Pin */}
      <rect x="14" y="95" width="130" height="18" rx="3" fill="#0f172a" stroke="#475569" strokeWidth="1" />
      {[
        { x: 24, lbl: "M1", clr: "#f87171" },
        { x: 46, lbl: "GND", clr: "#cbd5e1" },
        { x: 68, lbl: "C1", clr: "#fde047" },
        { x: 90, lbl: "C2", clr: "#4ade80" },
        { x: 112, lbl: "VCC", clr: "#60a5fa" },
        { x: 134, lbl: "M2", clr: "#f1f5f9" },
      ].map((p, i) => (
        <text
          key={i}
          x={p.x}
          y="106.5"
          textAnchor="middle"
          fontSize="5.8"
          fill={p.clr}
          fontFamily="monospace"
          fontWeight="bold"
        >
          {p.lbl}
        </text>
      ))}
    </svg>
  );
};