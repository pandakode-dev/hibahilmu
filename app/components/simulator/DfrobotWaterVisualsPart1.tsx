"use client";

import React from "react";

export const VisualDfrobotTurbidity: React.FC<{
  nilaiSensor?: number;
  nyala?: boolean;
  ukuran?: "ikon" | "kanvas";
}> = ({ nilaiSensor = 150, nyala = true, ukuran = "kanvas" }) => {
  const isIkon = ukuran === "ikon";
  const ntu = Math.max(0, Math.min(3000, nilaiSensor));
  const keruhTinggi = ntu >= 500;
  const warnaAirProbe =
    ntu < 100 ? "#38bdf8" : ntu < 500 ? "#fbbf24" : "#92400e";

  return (
    <svg
      viewBox="0 0 168 112"
      className={isIkon ? "w-12 h-10" : "w-full h-full"}
    >
      {/* ================= PROBE OPTIK TURBIDITY (KIRI) ================= */}
      {/* Kubah Plastik Transparan Sensor Optik */}
      <path
        d="M 12 36 C 12 18, 42 18, 42 36 L 42 52 L 12 52 Z"
        fill="#cbd5e1"
        fillOpacity="0.85"
        stroke="#94a3b8"
        strokeWidth="1.2"
      />
      {/* Celah Optik Tempat Air Masuk + Efek Kekeruhan Air */}
      <rect
        x="22"
        y="24"
        width="10"
        height="24"
        rx="2"
        fill={warnaAirProbe}
        opacity="0.85"
      />
      {/* Sinar LED Inframerah Optik di Dalam Probe */}
      {nyala && (
        <line
          x1="18"
          y1="36"
          x2="36"
          y2="36"
          stroke={keruhTinggi ? "#ef4444" : "#38bdf8"}
          strokeWidth="1.4"
          strokeDasharray="2 1.5"
        >
          <animate
            attributeName="opacity"
            values="0.3;1;0.3"
            dur="1.1s"
            repeatCount="indefinite"
          />
        </line>
      )}
      {/* Bodi Dudukan Hitam Probe */}
      <rect
        x="8"
        y="48"
        width="38"
        height="18"
        rx="3"
        fill="#18181b"
        stroke="#52525b"
        strokeWidth="1.1"
      />
      {/* Konektor Putih 3-Pin Bawah Probe */}
      <rect x="20" y="62" width="14" height="7" rx="1" fill="#f8fafc" stroke="#94a3b8" strokeWidth="0.7" />

      {/* 3 Kabel Penghubung (Hitam, Kuning, Merah) ke Board Turbidity V1.0 */}
      <path d="M 23 69 L 23 76 L 68 76 L 68 56 L 74 56" fill="none" stroke="#0f172a" strokeWidth="2" />
      <path d="M 27 69 L 27 81 L 64 81 L 64 64 L 74 64" fill="none" stroke="#eab308" strokeWidth="2" />
      <path d="M 31 69 L 31 86 L 60 86 L 60 72 L 74 72" fill="none" stroke="#ef4444" strokeWidth="2" />

      {/* ================= PCB HITAM-EMAS DFROBOT TURBIDITY V1.0 (KANAN) ================= */}
      <rect
        x="72"
        y="18"
        width="88"
        height="82"
        rx="5"
        fill="#111315"
        stroke="#475569"
        strokeWidth="1.2"
      />

      {/* 4 Lubang Baut Berbingkai Emas Khas DFRobot Gravity */}
      {[
        [80, 26],
        [152, 26],
        [80, 92],
        [152, 92],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="5.5" fill="#d97706" stroke="#fcd34d" strokeWidth="0.9" />
          <circle cx={cx} cy={cy} r="2.8" fill="#09090b" />
        </g>
      ))}

      {/* Sakelar Geser D <-> A (Atas Tengah) */}
      <text x="108" y="25" textAnchor="middle" fontSize="5.2" fill="#fde047" fontFamily="monospace" fontWeight="bold">
        D ↔ A
      </text>
      <rect x="97" y="27" width="22" height="10" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.8" />
      <circle cx="112" cy="32" r="3.6" fill="#334155" />

      {/* Teks "Turbidity sensor V1.0" */}
      <text x="134" y="34" textAnchor="middle" fontSize="4.6" fill="#fde047" fontFamily="monospace" fontWeight="bold">
        Turbidity
      </text>
      <text x="134" y="40" textAnchor="middle" fontSize="4.6" fill="#fde047" fontFamily="monospace">
        V1.0
      </text>

      {/* Konektor JST Putih Kiri (Dari Probe) */}
      <rect x="72" y="49" width="13" height="28" rx="1.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />

      {/* IC Komparator 8-Pin Tengah */}
      <rect x="108" y="54" width="13" height="14" rx="1" fill="#09090b" stroke="#52525b" strokeWidth="0.6" />
      {[56, 59, 62, 65].map((yP, i) => (
        <g key={i}>
          <rect x="105.5" y={yP} width="2.5" height="1.4" fill="#e2e8f0" />
          <rect x="121" y={yP} width="2.5" height="1.4" fill="#e2e8f0" />
        </g>
      ))}

      {/* LED PWR (Hijau) & LED Dout (Merah/Kuning Saat Keruh) */}
      <text x="134" y="49" textAnchor="middle" fontSize="4.6" fill="#f8fafc" fontFamily="monospace">PWR</text>
      <rect x="131" y="51" width="6" height="4" rx="0.8" fill={nyala ? "#22c55e" : "#14532d"} />
      <rect x="131" y="67" width="6" height="4" rx="0.8" fill={nyala && keruhTinggi ? "#ef4444" : "#854d0e"} />
      <text x="134" y="77" textAnchor="middle" fontSize="4.6" fill="#f8fafc" fontFamily="monospace">Dout</text>

      {/* Trimpot Biru Kotak "MIN" di Bawah */}
      <rect x="97" y="81" width="16" height="16" rx="1.5" fill="#2563eb" stroke="#93c5fd" strokeWidth="0.8" />
      <circle cx="105" cy="89" r="4.5" fill="#e2e8f0" />
      <line x1="102" y1="89" x2="108" y2="89" stroke="#334155" strokeWidth="1.4" />
      <line x1="105" y1="86" x2="105" y2="92" stroke="#334155" strokeWidth="1.4" />
      <text x="122" y="92" textAnchor="middle" fontSize="5" fill="#e2e8f0" fontFamily="monospace">MIN</text>
      <text x="136" y="92" textAnchor="middle" fontSize="5" fill="#f8fafc" fontFamily="monospace" fontWeight="bold">A&amp;D</text>

      {/* Konektor JST Putih 3-Pin Kanan (GND, VCC, AO) */}
      <rect x="145" y="47" width="15" height="34" rx="1.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />
      <line x1="150" y1="52" x2="161" y2="52" stroke="#0f172a" strokeWidth="2.2" />
      <line x1="150" y1="64" x2="161" y2="64" stroke="#ef4444" strokeWidth="2.2" />
      <line x1="150" y1="76" x2="161" y2="76" stroke="#2563eb" strokeWidth="2.2" />

      {/* Badge Nilai Live NTU */}
      {!isIkon && (
        <g>
          <rect x="6" y="92" width="58" height="14" rx="4" fill="#0f172a" stroke={warnaAirProbe} strokeWidth="0.9" />
          <text x="35" y="101.5" textAnchor="middle" fontSize="6.2" fill="#f8fafc" fontFamily="monospace" fontWeight="bold">
            {ntu} NTU
          </text>
        </g>
      )}
    </svg>
  );
};

export const VisualDfrobotPhV2: React.FC<{
  nilaiSensor?: number;
  nyala?: boolean;
  ukuran?: "ikon" | "kanvas";
}> = ({ nilaiSensor = 7.0, nyala = true, ukuran = "kanvas" }) => {
  const isIkon = ukuran === "ikon";
  const ph = Math.max(0, Math.min(14, Number(nilaiSensor) || 0));
  const warnaCairanPh =
    ph < 5.5
      ? "#ef4444"
      : ph < 6.5
      ? "#f97316"
      : ph <= 7.5
      ? "#10b981"
      : ph < 9.5
      ? "#3b82f6"
      : "#9333ea";

  return (
    <svg
      viewBox="0 0 168 118"
      className={isIkon ? "w-12 h-10" : "w-full h-full"}
    >
      {/* ================= GELAS KIMIA & PROBE pH CYAN (KIRI) ================= */}
      {/* Gelas Beaker Kaca Transparan */}
      <path
        d="M 8 56 L 12 56 L 12 104 C 12 108, 15 110, 19 110 L 45 110 C 49 110, 52 108, 52 104 L 52 56 L 55 56"
        fill="#e2e8f0"
        fillOpacity="0.14"
        stroke="#94a3b8"
        strokeWidth="1.4"
      />
      {/* Cairan di Dalam Gelas yang Warnanya Berubah Sesuai Nilai pH */}
      <rect
        x="13.5"
        y="68"
        width="37"
        height="40"
        rx="2"
        fill={warnaCairanPh}
        opacity="0.45"
      />
      {/* Garis Takaran Gelas Beaker */}
      {[74, 82, 90, 98].map((yLine, i) => (
        <line key={i} x1="41" y1={yLine} x2="48" y2={yLine} stroke="#cbd5e1" strokeWidth="1.2" />
      ))}

      {/* Batang Probe Kaca pH Berwarna Cyan (Persis Foto) */}
      <rect x="26" y="18" width="12" height="16" rx="2" fill="#fef3c7" stroke="#d97706" strokeWidth="0.8" />
      <rect x="28" y="34" width="8" height="64" rx="3" fill="#06b6d4" stroke="#67e8f9" strokeWidth="0.9" />
      <circle cx="32" cy="99" r="3" fill="#e0f2fe" stroke="#0891b2" strokeWidth="0.8" />

      {/* Kabel Hitam Melengkung dari Atas Probe ke Konektor BNC Perak */}
      <path
        d="M 32 18 C 32 3, 62 3, 62 38 L 62 76 L 74 76"
        fill="none"
        stroke="#0f172a"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* ================= KONEKTOR BNC PERAK ================= */}
      <rect x="72" y="71" width="9" height="10" rx="1" fill="#18181b" />
      <rect x="81" y="68" width="11" height="16" rx="1.5" fill="#cbd5e1" stroke="#475569" strokeWidth="0.9" />
      <rect x="92" y="70" width="9" height="12" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.8" />

      {/* ================= PCB HITAM-EMAS DFROBOT GRAVITY pH METER V2.0 ================= */}
      <rect
        x="100"
        y="46"
        width="62"
        height="62"
        rx="5"
        fill="#111315"
        stroke="#475569"
        strokeWidth="1.2"
      />
      {/* 4 Lubang Baut Berbingkai Emas */}
      {[
        [106, 52],
        [156, 52],
        [106, 102],
        [156, 102],
      ].map(([cx, cy], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="4.2" fill="#d97706" stroke="#fcd34d" strokeWidth="0.8" />
          <circle cx={cx} cy={cy} r="2.1" fill="#09090b" />
        </g>
      ))}

      {/* Logo & Teks DFROBOT Gravity pH Meter V2.0 */}
      <text x="131" y="57" textAnchor="middle" fontSize="5.2" fill="#f8fafc" fontFamily="monospace" fontWeight="bold">
        DFROBOT
      </text>
      {/* Komponen SMD & IC Op-Amp di Tengah */}
      <rect x="116" y="64" width="12" height="14" rx="1" fill="#1e293b" stroke="#64748b" strokeWidth="0.6" />
      <circle cx="131" cy="88" r="5" fill="none" stroke="#e2e8f0" strokeWidth="0.8" />
      <text x="131" y="90" textAnchor="middle" fontSize="4.8" fill="#f8fafc" fontFamily="monospace" fontWeight="bold">pH</text>

      <rect x="112" y="96" width="18" height="7" rx="1" fill="#f8fafc" />
      <text x="121" y="101.2" textAnchor="middle" fontSize="4.4" fill="#0f172a" fontFamily="sans-serif" fontWeight="bold">
        Gravity
      </text>
      <text x="142" y="101" textAnchor="middle" fontSize="4.2" fill="#fde047" fontFamily="monospace">
        pH V2.0
      </text>

      {/* LED Indikator Power */}
      <circle cx="144" cy="60" r="2.2" fill={nyala ? "#38bdf8" : "#1e3a8a"} />

      {/* Konektor JST Putih 3-Pin Kanan (-, +, A) */}
      <rect x="148" y="64" width="14" height="28" rx="1.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />
      <line x1="153" y1="68" x2="163" y2="68" stroke="#0f172a" strokeWidth="2.2" />
      <line x1="153" y1="78" x2="163" y2="78" stroke="#ef4444" strokeWidth="2.2" />
      <line x1="153" y1="88" x2="163" y2="88" stroke="#2563eb" strokeWidth="2.2" />

      {/* Badge Nilai Live pH */}
      {!isIkon && (
        <g>
          <rect x="98" y="24" width="64" height="15" rx="4" fill="#0f172a" stroke={warnaCairanPh} strokeWidth="1" />
          <text x="130" y="34" textAnchor="middle" fontSize="7" fill="#f8fafc" fontFamily="monospace" fontWeight="bold">
            pH {ph.toFixed(1)}
          </text>
        </g>
      )}
    </svg>
  );
};