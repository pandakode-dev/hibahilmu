"use client";

import React from "react";
import {
  VisualDfrobotTurbidity,
  VisualDfrobotPhV2,
} from "./DfrobotWaterVisualsPart1";

export const VisualDfrobotTdsV1: React.FC<{
  nilaiSensor?: number;
  nyala?: boolean;
  ukuran?: "ikon" | "kanvas";
}> = ({ nilaiSensor = 407, nyala = true, ukuran = "kanvas" }) => {
  const isIkon = ukuran === "ikon";
  const ppm = Math.max(0, Math.min(1000, Math.round(nilaiSensor)));
  const jumlahPartikel = ppm < 150 ? 2 : ppm < 500 ? 5 : 9;

  return (
    <svg
      viewBox="0 0 168 114"
      className={isIkon ? "w-12 h-10" : "w-full h-full"}
    >
      {/* ================= GELAS KIMIA & PROBE 2-GARPU TDS (KIRI) ================= */}
      <path
        d="M 8 44 L 12 44 L 12 100 C 12 104, 15 106, 19 106 L 47 106 C 51 106, 54 104, 54 100 L 54 44 L 57 44"
        fill="#e2e8f0"
        fillOpacity="0.14"
        stroke="#94a3b8"
        strokeWidth="1.4"
      />
      <rect x="13.5" y="64" width="39" height="40" rx="2" fill="#38bdf8" opacity="0.28" />

      {/* Partikel Padatan Terlarut (TDS) Melayang Sesuai Nilai PPM */}
      {!isIkon &&
        Array.from({ length: jumlahPartikel }).map((_, i) => (
          <circle
            key={i}
            cx={18 + ((i * 9) % 30)}
            cy={70 + ((i * 7) % 28)}
            r="1.4"
            fill={ppm > 600 ? "#f59e0b" : "#e0f2fe"}
            opacity="0.85"
          >
            <animate
              attributeName="cy"
              values={`${70 + ((i * 7) % 26)};${68 + ((i * 7) % 26)};${70 + ((i * 7) % 26)}`}
              dur="1.8s"
              repeatCount="indefinite"
            />
          </circle>
        ))}

      {/* Probe Hitam 2-Kaki Logam TDS */}
      <rect x="27" y="54" width="7" height="24" rx="1.5" fill="#18181b" stroke="#52525b" strokeWidth="0.8" />
      <rect x="25" y="76" width="11" height="7" rx="1" fill="#27272a" />
      <line x1="28.5" y1="83" x2="28.5" y2="96" stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="32.5" y1="83" x2="32.5" y2="96" stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" />

      {/* Kabel Hitam Bergelombang ke Konektor 2-Pin Kiri Board TDS */}
      <path
        d="M 30.5 54 C 30.5 18, 58 18, 64 56 C 68 78, 76 62, 86 62"
        fill="none"
        stroke="#0f172a"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* ================= PCB HITAM-EMAS DFROBOT GRAVITY TDS METER V1.0 ================= */}
      <rect x="88" y="28" width="74" height="68" rx="5" fill="#111315" stroke="#475569" strokeWidth="1.2" />
      {[
        [95, 35],
        [155, 35],
        [95, 89],
        [155, 89],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="4.6" fill="#d97706" stroke="#fcd34d" strokeWidth="0.8" />
          <circle cx={cx} cy={cy} r="2.2" fill="#09090b" />
        </g>
      ))}

      {/* Label Gravity TDS Meter V1.0 */}
      <rect x="114" y="31" width="22" height="7" rx="1" fill="#f8fafc" />
      <text x="125" y="36.5" textAnchor="middle" fontSize="4.6" fill="#0f172a" fontFamily="sans-serif" fontWeight="bold">
        Gravity
      </text>
      <text x="125" y="45" textAnchor="middle" fontSize="4.8" fill="#fde047" fontFamily="monospace" fontWeight="bold">
        TDS Meter V1.0
      </text>

      {/* Konektor JST Putih 2-Pin Kiri (Probe) */}
      <rect x="85" y="51" width="12" height="22" rx="1.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />

      {/* IC & Rangkaian SMD Tengah */}
      <rect x="112" y="54" width="16" height="16" rx="1" fill="#09090b" stroke="#64748b" strokeWidth="0.7" />
      <circle cx="141" cy="44" r="2.2" fill={nyala ? "#22c55e" : "#14532d"} />

      {/* Konektor JST Putih 3-Pin Kanan (-, +, A) */}
      <rect x="148" y="47" width="14" height="31" rx="1.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />
      <line x1="153" y1="52" x2="163" y2="52" stroke="#0f172a" strokeWidth="2.2" />
      <line x1="153" y1="63" x2="163" y2="63" stroke="#ef4444" strokeWidth="2.2" />
      <line x1="153" y1="74" x2="163" y2="74" stroke="#2563eb" strokeWidth="2.2" />

      {/* Badge Nilai Live PPM */}
      {!isIkon && (
        <g>
          <rect x="92" y="6" width="66" height="15" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="0.9" />
          <text x="125" y="16" textAnchor="middle" fontSize="6.6" fill="#bae6fd" fontFamily="monospace" fontWeight="bold">
            {ppm} ppm
          </text>
        </g>
      )}
    </svg>
  );
};

export const VisualDfrobotDoV1: React.FC<{
  nilaiSensor?: number;
  nyala?: boolean;
  ukuran?: "ikon" | "kanvas";
}> = ({ nilaiSensor = 7.4, nyala = true, ukuran = "kanvas" }) => {
  const isIkon = ukuran === "ikon";
  const doVal = Math.max(0, Math.min(20, Number(nilaiSensor) || 0));

  return (
    <svg
      viewBox="0 0 168 118"
      className={isIkon ? "w-12 h-10" : "w-full h-full"}
    >
      {/* ================= PROBE HITAM SILINDER DO GALVANIK (KIRI) ================= */}
      <rect x="14" y="14" width="18" height="80" rx="2" fill="#09090b" stroke="#3f3f46" strokeWidth="1.2" />
      {/* Tutup Membran Bertekstur di Bawah Probe DO */}
      <rect x="14" y="94" width="18" height="16" rx="2" fill="#1f2937" stroke="#64748b" strokeWidth="0.9" />
      <line x1="16" y1="98" x2="30" y2="98" stroke="#475569" strokeWidth="1" strokeDasharray="2 1" />
      <line x1="16" y1="102" x2="30" y2="102" stroke="#475569" strokeWidth="1" strokeDasharray="2 1" />
      <line x1="16" y1="106" x2="30" y2="106" stroke="#475569" strokeWidth="1" strokeDasharray="2 1" />

      {/* Gelembung Oksigen O2 Naik di Sekitar Membran Saat DO > 0 */}
      {!isIkon && nyala && doVal > 0 && (
        <g>
          {[10, 22, 34].map((xB, idx) => (
            <circle key={idx} cx={xB} cy="108" r="2" fill="#38bdf8" opacity="0.8">
              <animate
                attributeName="cy"
                values="110;82"
                dur={`${1.1 + idx * 0.3}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.9;0"
                dur={`${1.1 + idx * 0.3}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </g>
      )}

      {/* Kabel Hitam Melengkung ke Konektor BNC Perak */}
      <path
        d="M 23 14 C 23 2, 48 2, 48 34 L 48 66 L 62 66"
        fill="none"
        stroke="#0f172a"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* ================= KONEKTOR BNC PERAK ================= */}
      <rect x="60" y="61" width="9" height="10" rx="1" fill="#18181b" />
      <rect x="69" y="57" width="12" height="18" rx="1.5" fill="#cbd5e1" stroke="#475569" strokeWidth="0.9" />
      <rect x="81" y="59" width="9" height="14" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.8" />

      {/* ================= PCB HITAM-EMAS DFROBOT GRAVITY DO V1.0 ================= */}
      <rect x="89" y="34" width="73" height="68" rx="5" fill="#111315" stroke="#475569" strokeWidth="1.2" />
      {[
        [96, 41],
        [155, 41],
        [96, 95],
        [155, 95],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="4.5" fill="#d97706" stroke="#fcd34d" strokeWidth="0.8" />
          <circle cx={cx} cy={cy} r="2.2" fill="#09090b" />
        </g>
      ))}

      <rect x="115" y="37" width="22" height="7" rx="1" fill="#f8fafc" />
      <text x="126" y="42.2" textAnchor="middle" fontSize="4.6" fill="#0f172a" fontFamily="sans-serif" fontWeight="bold">
        Gravity
      </text>
      <text x="126" y="49.5" textAnchor="middle" fontSize="4.2" fill="#fde047" fontFamily="monospace" fontWeight="bold">
        Dissolved O2 V1.0
      </text>

      {/* Komponen SMD & LED */}
      <rect x="108" y="60" width="14" height="12" rx="1" fill="#1e293b" stroke="#64748b" strokeWidth="0.7" />
      <circle cx="131" cy="66" r="2.3" fill={nyala ? "#22c55e" : "#14532d"} />
      <text x="126" y="96" textAnchor="middle" fontSize="5" fill="#f8fafc" fontFamily="monospace" fontWeight="bold">
        DFROBOT
      </text>

      {/* Konektor JST Putih 3-Pin Kanan (-, +, A) */}
      <rect x="148" y="50" width="14" height="31" rx="1.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />
      <line x1="153" y1="54" x2="163" y2="54" stroke="#0f172a" strokeWidth="2.2" />
      <line x1="153" y1="65" x2="163" y2="65" stroke="#ef4444" strokeWidth="2.2" />
      <line x1="153" y1="76" x2="163" y2="76" stroke="#2563eb" strokeWidth="2.2" />

      {/* Badge Nilai Live mg/L */}
      {!isIkon && (
        <g>
          <rect x="88" y="10" width="74" height="15" rx="4" fill="#0f172a" stroke={doVal < 4 ? "#ef4444" : "#10b981"} strokeWidth="0.9" />
          <text x="125" y="20" textAnchor="middle" fontSize="6.6" fill="#ecfdf5" fontFamily="monospace" fontWeight="bold">
            O2 {doVal.toFixed(1)} mg/L
          </text>
        </g>
      )}
    </svg>
  );
};

export const VisualDfrobotDs18b20Water: React.FC<{
  nilaiSensor?: number;
  nyala?: boolean;
  ukuran?: "ikon" | "kanvas";
}> = ({ nilaiSensor = 26.5, nyala = true, ukuran = "kanvas" }) => {
  const isIkon = ukuran === "ikon";
  const suhu = Number(nilaiSensor) || 26.5;
  const warnaSuhu = suhu > 35 ? "#ef4444" : suhu < 15 ? "#38bdf8" : "#10b981";

  return (
    <svg
      viewBox="0 0 168 112"
      className={isIkon ? "w-12 h-10" : "w-full h-full"}
    >
      <defs>
        <linearGradient id="steelProbeDs18" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="35%" stopColor="#f8fafc" />
          <stop offset="70%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>

      {/* ================= PROBE STAINLESS STEEL WATERPROOF DS18B20 (KIRI) ================= */}
      {/* Gulungan Kabel Hitam Tebal (Persis Foto) */}
      <ellipse cx="40" cy="48" rx="28" ry="24" fill="none" stroke="#18181b" strokeWidth="4.5" />
      <ellipse cx="40" cy="48" rx="23" ry="19" fill="none" stroke="#27272a" strokeWidth="3.5" />

      {/* Tabung Probe Stainless Steel Mengkilap */}
      <rect
        x="16"
        y="76"
        width="44"
        height="11"
        rx="5"
        fill="url(#steelProbeDs18)"
        stroke="#64748b"
        strokeWidth="1"
      />
      {/* Heatshrink Hitam Pangkal Probe */}
      <rect x="8" y="77.5" width="12" height="8" rx="2" fill="#09090b" />

      {/* 3 Ujung Kabel Warna (Kuning, Merah, Hitam) Masuk ke Terminal Blok Abu-abu */}
      <line x1="68" y1="45" x2="86" y2="45" stroke="#eab308" strokeWidth="2.2" />
      <line x1="68" y1="56" x2="86" y2="56" stroke="#ef4444" strokeWidth="2.2" />
      <line x1="68" y1="67" x2="86" y2="67" stroke="#0f172a" strokeWidth="2.2" />

      {/* ================= ADAPTOR DFROBOT PLUGABLE TERMINAL V2 (KANAN) ================= */}
      <rect x="84" y="28" width="78" height="56" rx="5" fill="#111315" stroke="#475569" strokeWidth="1.2" />

      {/* Blok Terminal Tekan Abu-Abu 3-Slot (Kiri Board) */}
      <rect x="86" y="34" width="24" height="44" rx="2" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="0.9" />
      {[40, 52, 64].map((ySlot, i) => (
        <rect key={i} x="96" y={ySlot} width="10" height="7" rx="1" fill="#e2e8f0" stroke="#475569" strokeWidth="0.7" />
      ))}

      {/* 2 Lubang Baut Emas di Tengah Kanan (Sesuai Foto Plugable Terminal V2) */}
      <circle cx="132" cy="36" r="4.5" fill="#d97706" stroke="#fcd34d" strokeWidth="0.8" />
      <circle cx="132" cy="36" r="2.2" fill="#09090b" />
      <circle cx="132" cy="76" r="4.5" fill="#d97706" stroke="#fcd34d" strokeWidth="0.8" />
      <circle cx="132" cy="76" r="2.2" fill="#09090b" />

      {/* Resistor Pull-up 4.7K + Label Plugable Terminal V2 */}
      <rect x="118" y="48" width="8" height="14" rx="1" fill="#1e293b" stroke="#64748b" strokeWidth="0.6" />
      <circle cx="122" cy="36" r="2" fill={nyala ? warnaSuhu : "#334155"} />
      <text x="148" y="74" textAnchor="middle" fontSize="3.8" fill="#f8fafc" fontFamily="monospace" fontWeight="bold">
        Plugable
      </text>
      <text x="148" y="79" textAnchor="middle" fontSize="3.8" fill="#fde047" fontFamily="monospace">
        Term V2
      </text>

      {/* Konektor JST Putih 3-Pin Kanan (D, +, -) */}
      <rect x="148" y="40" width="14" height="31" rx="1.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />
      <line x1="153" y1="44" x2="163" y2="44" stroke="#22c55e" strokeWidth="2.2" />
      <line x1="153" y1="56" x2="163" y2="56" stroke="#ef4444" strokeWidth="2.2" />
      <line x1="153" y1="68" x2="163" y2="68" stroke="#0f172a" strokeWidth="2.2" />

      {/* Badge Suhu Air Live */}
      {!isIkon && (
        <g>
          <rect x="92" y="6" width="66" height="15" rx="4" fill="#0f172a" stroke={warnaSuhu} strokeWidth="0.9" />
          <text x="125" y="16" textAnchor="middle" fontSize="6.8" fill="#f8fafc" fontFamily="monospace" fontWeight="bold">
            {suhu.toFixed(1)} °C
          </text>
        </g>
      )}
    </svg>
  );
};

// ============================================================================
// WRAPPER TERPADU UNTUK MEMANGGIL KELIMA VISUAL SENSOR AIR DFROBOT
// ============================================================================
export const VisualDfrobotWaterSensor: React.FC<{
  tipe: string;
  nilaiSensor?: number;
  nyala?: boolean;
  ukuran?: "ikon" | "kanvas";
}> = ({ tipe, nilaiSensor, nyala = true, ukuran = "kanvas" }) => {
  if (tipe === "sensor_turbidity") {
    return (
      <VisualDfrobotTurbidity
        nilaiSensor={nilaiSensor}
        nyala={nyala}
        ukuran={ukuran}
      />
    );
  }
  if (tipe === "sensor_ph") {
    return (
      <VisualDfrobotPhV2
        nilaiSensor={nilaiSensor}
        nyala={nyala}
        ukuran={ukuran}
      />
    );
  }
  if (tipe === "sensor_tds") {
    return (
      <VisualDfrobotTdsV1
        nilaiSensor={nilaiSensor}
        nyala={nyala}
        ukuran={ukuran}
      />
    );
  }
  if (tipe === "sensor_do") {
    return (
      <VisualDfrobotDoV1
        nilaiSensor={nilaiSensor}
        nyala={nyala}
        ukuran={ukuran}
      />
    );
  }
  return (
    <VisualDfrobotDs18b20Water
      nilaiSensor={nilaiSensor}
      nyala={nyala}
      ukuran={ukuran}
    />
  );
};