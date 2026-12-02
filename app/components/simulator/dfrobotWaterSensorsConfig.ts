// app/components/simulator/dfrobotWaterSensorsConfig.ts
import { TitikPinFisik } from "./pinoutDefinitions";

export const DAFTAR_TIPE_DFROBOT_WATER = [
  "sensor_turbidity",
  "sensor_ph",
  "sensor_tds",
  "sensor_do",
  "ds18b20_air",
] as const;

export type TipeDfrobotWater = (typeof DAFTAR_TIPE_DFROBOT_WATER)[number];

export function apakahDfrobotWaterSensor(tipe: string): boolean {
  return (DAFTAR_TIPE_DFROBOT_WATER as readonly string[]).includes(tipe);
}

// ============================================================================
// 1. PINOUT 3-PIN GRAVITY DFROBOT (KONEKTOR JST PUTIH DI SISI KANAN PCB)
// ============================================================================
export function ambilLayoutDfrobotWater(tipe: string): {
  lebar: number;
  tinggi: number;
  fungsiUtama: string;
  pins: TitikPinFisik[];
} | null {
  if (tipe === "sensor_turbidity") {
    return {
      lebar: 168,
      tinggi: 112,
      fungsiUtama:
        "DFRobot Gravity Turbidity Sensor V1.0 — Mengukur kekeruhan air (0–3000 NTU) dengan sakelar D/A & trimpot MIN",
      pins: [
        {
          idPin: "GND",
          nomorPin: 1,
          nama: "Pin 1: GND (Kabel Hitam)",
          x: 162,
          y: 52,
          sisi: "kanan",
          kategori: "GND",
          keterangan: "Ground 0V (Kabel Hitam JST Gravity)",
        },
        {
          idPin: "VCC",
          nomorPin: 2,
          nama: "Pin 2: VCC +5V (Kabel Merah)",
          x: 162,
          y: 64,
          sisi: "kanan",
          kategori: "POWER",
          keterangan: "Catu daya +5V DC (Kabel Merah JST Gravity)",
        },
        {
          idPin: "AO",
          nomorPin: 3,
          nama: "Pin 3: OUT / AO (Kabel Biru)",
          x: 162,
          y: 76,
          sisi: "kanan",
          kategori: "ADC",
          keterangan: "Sinyal Analog/Digital kekeruhan air -> ke A0 / GPIO34",
        },
      ],
    };
  }

  if (tipe === "sensor_ph") {
    return {
      lebar: 168,
      tinggi: 118,
      fungsiUtama:
        "DFRobot Gravity Analog pH Meter V2.0 — Probe kaca BNC & papan konverter Gravity (0–14 pH)",
      pins: [
        {
          idPin: "GND",
          nomorPin: 1,
          nama: "Pin 1: - / GND (Hitam)",
          x: 162,
          y: 68,
          sisi: "kanan",
          kategori: "GND",
          keterangan: "Ground 0V (Pin '-' konektor Gravity)",
        },
        {
          idPin: "VCC",
          nomorPin: 2,
          nama: "Pin 2: + / VCC 5V (Merah)",
          x: 162,
          y: 78,
          sisi: "kanan",
          kategori: "POWER",
          keterangan: "Catu daya 3.3V–5V (Pin '+' konektor Gravity)",
        },
        {
          idPin: "AO",
          nomorPin: 3,
          nama: "Pin 3: A / Analog Out (Biru)",
          x: 162,
          y: 88,
          sisi: "kanan",
          kategori: "ADC",
          keterangan: "Output tegangan analog pH -> ke A0 / GPIO34",
        },
      ],
    };
  }

  if (tipe === "sensor_tds") {
    return {
      lebar: 168,
      tinggi: 114,
      fungsiUtama:
        "DFRobot Gravity Analog TDS Meter V1.0 — Probe 2-elektroda tahan air untuk padatan terlarut (0–1000 ppm)",
      pins: [
        {
          idPin: "GND",
          nomorPin: 1,
          nama: "Pin 1: - / GND (Hitam)",
          x: 162,
          y: 52,
          sisi: "kanan",
          kategori: "GND",
          keterangan: "Ground 0V (Pin '-' konektor Gravity)",
        },
        {
          idPin: "VCC",
          nomorPin: 2,
          nama: "Pin 2: + / VCC 3.3V-5V (Merah)",
          x: 162,
          y: 63,
          sisi: "kanan",
          kategori: "POWER",
          keterangan: "Catu daya 3.3V–5.5V (Pin '+' konektor Gravity)",
        },
        {
          idPin: "AO",
          nomorPin: 3,
          nama: "Pin 3: A / Analog Out (Biru)",
          x: 162,
          y: 74,
          sisi: "kanan",
          kategori: "ADC",
          keterangan: "Output tegangan analog TDS -> ke A1 / GPIO35",
        },
      ],
    };
  }

  if (tipe === "sensor_do") {
    return {
      lebar: 168,
      tinggi: 118,
      fungsiUtama:
        "DFRobot Gravity Dissolved Oxygen Sensor V1.0 — Probe galvanik BNC untuk oksigen terlarut (0–20 mg/L)",
      pins: [
        {
          idPin: "GND",
          nomorPin: 1,
          nama: "Pin 1: - / GND (Hitam)",
          x: 162,
          y: 54,
          sisi: "kanan",
          kategori: "GND",
          keterangan: "Ground 0V (Pin '-' konektor Gravity)",
        },
        {
          idPin: "VCC",
          nomorPin: 2,
          nama: "Pin 2: + / VCC 3.3V-5V (Merah)",
          x: 162,
          y: 65,
          sisi: "kanan",
          kategori: "POWER",
          keterangan: "Catu daya 3.3V–5V (Pin '+' konektor Gravity)",
        },
        {
          idPin: "AO",
          nomorPin: 3,
          nama: "Pin 3: A / Analog Out (Biru)",
          x: 162,
          y: 76,
          sisi: "kanan",
          kategori: "ADC",
          keterangan: "Output tegangan analog DO -> ke A1 / GPIO34",
        },
      ],
    };
  }

  if (tipe === "ds18b20_air") {
    return {
      lebar: 168,
      tinggi: 112,
      fungsiUtama:
        "DFRobot Waterproof DS18B20 + Plugable Terminal V2 — Probe stainless steel tahan air (-10°C s/d +85°C)",
      pins: [
        {
          idPin: "DATA",
          nomorPin: 1,
          nama: "Pin 1: D / DATA One-Wire (Hijau/Kuning)",
          x: 162,
          y: 44,
          sisi: "kanan",
          kategori: "GPIO",
          keterangan: "Jalur data digital One-Wire -> ke GPIO15 / D2",
        },
        {
          idPin: "VCC",
          nomorPin: 2,
          nama: "Pin 2: + / VCC 3.3V-5V (Merah)",
          x: 162,
          y: 56,
          sisi: "kanan",
          kategori: "POWER",
          keterangan: "Catu daya 3.3V–5V (Pin '+' Plugable Terminal V2)",
        },
        {
          idPin: "GND",
          nomorPin: 3,
          nama: "Pin 3: - / GND (Hitam)",
          x: 162,
          y: 68,
          sisi: "kanan",
          kategori: "GND",
          keterangan: "Ground 0V (Pin '-' Plugable Terminal V2)",
        },
      ],
    };
  }

  return null;
}

// ============================================================================
// 2. RENTANG SLIDER INSPECTOR UNTUK KELIMA SENSOR AIR DFROBOT
// ============================================================================
export function ambilRentangDfrobotWater(tipe: string): {
  punyaSlider: boolean;
  labelParameter: string;
  catatanFisik: string;
  min: number;
  max: number;
  step: number;
  satuan: string;
  defaultVal: number;
} | null {
  if (tipe === "sensor_turbidity") {
    return {
      punyaSlider: true,
      labelParameter: "KEKERUHAN AIR (DFROBOT TURBIDITY V1.0)",
      min: 0,
      max: 3000,
      step: 25,
      satuan: "NTU",
      defaultVal: 150,
      catatanFisik:
        "0–50 NTU (Jernih) | 50–500 NTU (Agak Keruh) | > 500 NTU (Sangat Keruh / Berlumpur).",
    };
  }
  if (tipe === "sensor_ph") {
    return {
      punyaSlider: true,
      labelParameter: "DERAJAT KEASAMAN AIR (DFROBOT pH METER V2.0)",
      min: 0,
      max: 14,
      step: 0.1,
      satuan: "pH",
      defaultVal: 7.0,
      catatanFisik:
        "0–6.4 pH (Asam - Merah/Oranye) | 6.5–7.5 pH (Netral - Hijau/Biru) | 7.6–14 pH (Basa - Ungu).",
    };
  }
  if (tipe === "sensor_tds") {
    return {
      punyaSlider: true,
      labelParameter: "PADATAN TERLARUT (DFROBOT TDS METER V1.0)",
      min: 0,
      max: 1000,
      step: 10,
      satuan: "ppm",
      defaultVal: 407,
      catatanFisik:
        "0–300 ppm (Air Minum Sangat Baik) | 300–600 ppm (Sedang) | > 600 ppm (Tinggi Mineral/Polutan).",
    };
  }
  if (tipe === "sensor_do") {
    return {
      punyaSlider: true,
      labelParameter: "OKSIGEN TERLARUT (DFROBOT DO SENSOR V1.0)",
      min: 0,
      max: 20,
      step: 0.2,
      satuan: "mg/L",
      defaultVal: 7.4,
      catatanFisik:
        "< 4.0 mg/L (Kritis/Hipoksia) | 5.0–9.0 mg/L (Optimal Budidaya Ikan/Udang) | > 9.0 mg/L (Sangat Kaya O2).",
    };
  }
  if (tipe === "ds18b20_air") {
    return {
      punyaSlider: true,
      labelParameter: "SUHU AIR WATERPROOF (DFROBOT DS18B20)",
      min: -10,
      max: 85,
      step: 0.5,
      satuan: "°C",
      defaultVal: 26.5,
      catatanFisik:
        "Rentang ukur probe stainless steel tahan air DS18B20 dengan adaptor Plugable Terminal V2.",
    };
  }
  return null;
}