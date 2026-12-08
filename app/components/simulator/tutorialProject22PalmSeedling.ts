// app/components/simulator/tutorialProject22PalmSeedling.ts
import { PresetTutorialProject } from "./tutorialProjectsData";

export const PROYEK_22_PALM_SEEDLING_QC: PresetTutorialProject = {
  id: "wokwi-p22-raspi-sawit-rule-based-scoring",
  judul:
    "Sistem Monitoring & Quality Check Kualitas Bibit Kelapa Sawit Berbasis Rule-Based Scoring (Raspberry Pi + Pi Cam 3 + USB Cam + LCD TFT 3.5\")",
  level: "Proyek 22 • Computer Vision & Rule-Based Scoring",
  kategoriProyek: "AI, Vision & Pertanian",
  deskripsiSingkat:
    "Implementasi Proposal PA Politeknik Caltex Riau: Raspberry Pi menangkap citra daun bibit kelapa sawit tahap Main Nursery dengan Pi Camera Module 3 / USB Webcam, mengekstrak persentase warna hijau & daun kering (OpenCV HSV), menggabungkannya dengan input jumlah pelepah via Rule-Based Scoring (w_daun=0.6, w_pelepah=0.4), lalu menampilkan kategori Baik/Sedang/Buruk di LCD TFT 3.5\" & Web Dashboard.",
  langkahWiring: [
    "1. Klik 'Pi Camera Module 3 CSI' -> geser slider % Hijau Daun (misal 85% normal atau 50% menguning) untuk mensimulasikan ekstraksi fitur HSV OpenCV.",
    "2. Klik 'USB Webcam HD' -> geser slider % Daun Kering/Rusak (≤5% normal, 6–15% rusak ringan, >15% rusak berat).",
    "3. Klik 'LCD TFT Touchscreen 3.5\"' -> ubah input Jumlah Pelepah (acuan = 6 pelepah) dan lihat Skor Akhir + Kategori (BAIK / SEDANG / BURUK) langsung berubah di layar LCD TFT & Grafik Dashboard IoT!",
  ],
  nodes: [
    {
      id: "p22-raspi",
      tipe: "raspberry_pi_sbc",
      label: "Raspberry Pi 4/5 SBC",
      x: 30,
      y: 75,
      nilaiSensor: 1,
      nyala: true,
    },
    {
      id: "p22-picam",
      tipe: "raspi_cam_module3",
      label: "Pi Camera Module 3 CSI",
      x: 270,
      y: 65,
      nilaiSensor: 85, // % Hijau Daun (Hijau Normal -> Skor 100)
      nyala: true,
    },
    {
      id: "p22-usbcam",
      tipe: "usb_webcam_hd",
      label: "USB Webcam HD",
      x: 495,
      y: 65,
      nilaiSensor: 3, // % Kering/Rusak (Normal -> Skor 100)
      nyala: true,
    },
    {
      id: "p22-tft",
      tipe: "lcd_tft_touch_35",
      label: "LCD TFT Touchscreen 3.5\"",
      x: 315,
      y: 195,
      nilaiSensor: 7, // Jumlah Pelepah (≥ 6 Acuan -> Skor 100)
      nyala: true,
    },
  ],
  kabel: [
    {
      id: "p22-k1",
      dariId: "p22-raspi",
      pinAsal: "CSI0",
      keId: "p22-picam",
      pinTujuan: "CSI_RIBBON",
      warna: "#f97316",
      titikSiku: [
        { x: 162, y: 240 },
        { x: 255, y: 98 },
      ],
    },
    {
      id: "p22-k2",
      dariId: "p22-raspi",
      pinAsal: "USB3",
      keId: "p22-usbcam",
      pinTujuan: "USB_OUT",
      warna: "#38bdf8",
      titikSiku: [
        { x: 245, y: 145 },
        { x: 465, y: 128 },
      ],
    },
    {
      id: "p22-k3",
      dariId: "p22-raspi",
      pinAsal: "HDMI0",
      keId: "p22-tft",
      pinTujuan: "HDMI_IN",
      warna: "#22c55e",
      titikSiku: [
        { x: 108, y: 345 },
        { x: 367, y: 345 },
      ],
    },
    {
      id: "p22-k4",
      dariId: "p22-raspi",
      pinAsal: "GPIO11",
      keId: "p22-tft",
      pinTujuan: "TOUCH_SPI",
      warna: "#eab308",
      titikSiku: [
        { x: 268, y: 251 },
        { x: 268, y: 352 }, { x: 441, y: 352 },
      ],
    },
  ],
  kodePerMcu: {
    "p22-raspi": `// ============================================================================
// PROYEK 22: MONITORING & QUALITY CHECK BIBIT KELAPA SAWIT (RASPBERRY PI)
// Catatan: Raspberry Pi menjalankan Python 3 (buka tab MicroPython / Python!).
// ============================================================================
#include <Arduino.h>
void setup() {
  Serial.begin(115200);
  Serial.println("=== [PROYEK 22] BUKA TAB PYTHON / MICROPYTHON UNTUK KODE OPENCV + RULE-BASED SCORING ===");
}
void loop() {
  delay(1000);
}`,
  },
  kodeMicroPythonPerMcu: {
    "p22-raspi": `# ============================================================================
# PROYEK 22 (PYTHON 3 / RASPBERRY PI OS):
# SISTEM MONITORING & QUALITY CHECK BIBIT KELAPA SAWIT (RULE-BASED SCORING)
# Hardware: Raspberry Pi 4/5 + Pi Camera Module 3 / USB Webcam + LCD TFT 3.5"
# ============================================================================
import cv2
import numpy as np
import sqlite3
import datetime
from picamera2 import Picamera2

ACUAN_PELEPAH = 6  # Acuan umur bibit Main Nursery (6-9 bulan)

def proses_citra_hsv(path_citra: str):
    """Ekstraksi fitur warna daun (Hijau, Kuning, Kering) pada ruang warna HSV."""
    img = cv2.imread(path_citra)
    img = cv2.resize(img, (640, 480))
    blur = cv2.GaussianBlur(img, (5, 5), 0)
    hsv = cv2.cvtColor(blur, cv2.COLOR_BGR2HSV)

    mask_hijau  = cv2.inRange(hsv, (35, 40, 40), (85, 255, 255))
    mask_kuning = cv2.inRange(hsv, (20, 40, 40), (35, 255, 255))
    mask_kering = cv2.inRange(hsv, (10, 40, 20), (20, 255, 200))

    luas_daun = max(1, cv2.countNonZero(mask_hijau | mask_kuning | mask_kering))
    persen_hijau  = cv2.countNonZero(mask_hijau)  / luas_daun * 100.0
    persen_kuning = cv2.countNonZero(mask_kuning) / luas_daun * 100.0
    persen_kering = cv2.countNonZero(mask_kering) / luas_daun * 100.0
    return persen_hijau, persen_kuning, persen_kering

def hitung_rule_based_scoring(persen_hijau: float, persen_kering: float, jumlah_pelepah: int):
    """Penerapan Tabel 3.4 - 3.7 serta Persamaan (3.2) dan (3.3)."""
    # 1. Skor Warna Daun (Tabel 3.4)
    if persen_hijau >= 80:
        s_warna = 100
    elif persen_hijau >= 60:
        s_warna = 70
    else:
        s_warna = 40

    # 2. Skor Kondisi Fisik Daun (Tabel 3.5)
    if persen_kering <= 5:
        s_fisik = 100
    elif persen_kering <= 15:
        s_fisik = 70
    else:
        s_fisik = 40

    # 3. Skor Jumlah Pelepah (Tabel 3.6)
    if jumlah_pelepah >= ACUAN_PELEPAH:
        s_pelepah = 100
    elif jumlah_pelepah == ACUAN_PELEPAH - 1:
        s_pelepah = 70
    else:
        s_pelepah = 40

    # 4. Skor Kondisi Daun & Skor Akhir (w_daun=0.6, w_pelepah=0.4)
    s_daun = 0.5 * s_warna + 0.5 * s_fisik
    s_akhir = round(0.6 * s_daun + 0.4 * s_pelepah, 1)

    # 5. Kategori Kualitas Bibit (Tabel 3.7)
    if s_akhir >= 80:
        kategori = "BAIK"
    elif s_akhir >= 60:
        kategori = "SEDANG"
    else:
        kategori = "BURUK"

    return s_warna, s_fisik, s_pelepah, s_akhir, kategori

def jalankan_pemeriksaan(kode_bibit="B001", jumlah_pelepah=7):
    waktu = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    path = f"/home/pi/citra/{kode_bibit}_{waktu}.jpg"

    cam = Picamera2()
    cam.configure(cam.create_still_configuration())
    cam.start()
    cam.capture_file(path)

    hijau, kuning, kering = proses_citra_hsv(path)
    s_warna, s_fisik, s_pelepah, s_akhir, kategori = hitung_rule_based_scoring(
        hijau, kering, jumlah_pelepah
    )
    print(f"[QC SAWIT] {kode_bibit} | Hijau:{hijau:.1f}% | Kering:{kering:.1f}% | Pelepah:{jumlah_pelepah} -> Skor:{s_akhir} ({kategori})")

if __name__ == "__main__":
    jalankan_pemeriksaan("B001", 7)
`,
  },
  blynkWidgets: [
    {
      id: "w-p22-1",
      tipe: "gauge",
      kategoriWidget: "Monitor & Grafik",
      judul: "Warna Hijau Daun HSV (Pi Cam 3)",
      virtualPin: "V1",
      satuan: "%",
      warna: "emerald",
      targetTipeKomponen: "raspi_cam_module3",
    },
    {
      id: "w-p22-2",
      tipe: "gauge",
      kategoriWidget: "Monitor & Grafik",
      judul: "Daun Kering / Rusak (USB Cam)",
      virtualPin: "V2",
      satuan: "%",
      warna: "rose",
      targetTipeKomponen: "usb_webcam_hd",
    },
    {
      id: "w-p22-3",
      tipe: "gauge",
      kategoriWidget: "Kontrol & Input",
      judul: "Input Jumlah Pelepah (Acuan 6)",
      virtualPin: "V3",
      satuan: "pelepah",
      warna: "sky",
      targetTipeKomponen: "lcd_tft_touch_35",
    },
    {
      id: "w-p22-4",
      tipe: "superchart",
      kategoriWidget: "Monitor & Grafik",
      judul: "Grafik Riwayat % Hijau Daun",
      virtualPin: "V4",
      satuan: "%",
      warna: "emerald",
      targetTipeKomponen: "raspi_cam_module3",
    },
    {
      id: "w-p22-5",
      tipe: "superchart",
      kategoriWidget: "Monitor & Grafik",
      judul: "Grafik Riwayat % Kerusakan Daun",
      virtualPin: "V5",
      satuan: "%",
      warna: "amber",
      targetTipeKomponen: "usb_webcam_hd",
    },
  ] as any,
};