// app/components/simulator/tutorialProject21SmartIrrigation.ts
import { PresetTutorialProject } from "./tutorialProjectsData";

export const PROYEK_21_SMART_IRRIGATION_SYSTEM: PresetTutorialProject = {
  id: "wokwi-p21-smart-irrigation-jga25-rain-soil",
  judul:
    "Sistem Manajemen Lahan & Irigasi Cerdas IoT (ESP32 + GPS NEO-6M + HC-SR04 + Rain Drop YL-83 + Capacitive Soil v1.2 + Motor DC Gearbox JGA25-370)",
  level: "Proyek 21 • Sistem Irigasi Full-Stack IoT",
  kategoriProyek: "IoT & Cloud",
  deskripsiSingkat:
    "Arsitektur lengkap sesuai diagram sistem: ESP32 membaca Kelembapan Tanah (Capacitive Soil v1.2), Deteksi Hujan (Rain Drop YL-83), Level Air Tandon (HC-SR04), dan Koordinat GPS NEO-6M. Jika Tanah Kering (< 30%), Tidak Hujan (< 40%), dan Air Tandon Tersedia (< 100 cm), Motor DC Gearbox JGA25-370 menyala otomatis & mengirim peringatan ke IoT Cloud!",
  langkahWiring: [
    "1. Klik tombol '⚡ Simulasikan Kondisi Aktif (Uji Aktuator NYALA)' untuk mengatur Kelembapan Tanah = 10% (Sangat Rendah), Hujan = 0% (Tidak Hujan), dan Jarak Tandon = 20 cm -> Motor DC Gearbox JGA25-370 langsung berputar 130 RPM!",
    "2. Uji Proteksi Hujan: Klik 'Rain Drop Sensor YL-83' lalu geser slider Hujan ke >= 40% -> Pompa JGA25-370 otomatis MATI agar tidak boros air saat hujan turun!",
    "3. Pantau Peta GPS, Riwayat Kelembapan, Deteksi Hujan, Level Air, dan Peringatan Sistem Irigasi di panel Dashboard IoT Blynk bawah.",
  ],
  nodes: [
    {
      id: "p21-esp",
      tipe: "esp32",
      label: "ESP32 Dev Board",
      x: 20,
      y: 65,
      nyala: true,
    },
    {
      id: "p21-gps",
      tipe: "gps_neo6m",
      label: "GPS NEO-6M Module",
      x: 210,
      y: 25,
      nilaiSensor: 9,
      nyala: true,
    },
    {
      id: "p21-ultra",
      tipe: "ultrasonik",
      label: "HC-SR04 Ultrasonic",
      x: 210,
      y: 185,
      nilaiSensor: 22, // Air tandon tersedia (22 cm)
      nyala: true,
    },
    {
      id: "p21-rain",
      tipe: "rain_drop_yl83",
      label: "Rain Drop Sensor YL-83",
      x: 395,
      y: 25,
      nilaiSensor: 0, // Tidak hujan (0%)
      nyala: true,
    },
    {
      id: "p21-soil",
      tipe: "capacitive_soil_v12",
      label: "Capacitive Soil v1.2",
      x: 565,
      y: 25,
      nilaiSensor: 10, // Kelembapan 10% (Sangat Rendah -> Memicu Pompa!)
      nyala: true,
    },
    {
      id: "p21-motor",
      tipe: "motor_jga25_370",
      label: "Motor DC Gearbox JGA25-370",
      x: 455,
      y: 195,
      nilaiSensor: 130,
      nyala: true,
    },
  ],
  kabel: [
    {
      id: "p21-k1",
      dariId: "p21-gps",
      pinAsal: "TXD",
      keId: "p21-esp",
      pinTujuan: "GPIO16",
      warna: "#38bdf8",
      titikSiku: [
        { x: 245, y: 155 },
        { x: 190, y: 185 },
      ],
    },
    {
      id: "p21-k2",
      dariId: "p21-ultra",
      pinAsal: "TRIG",
      keId: "p21-esp",
      pinTujuan: "GPIO12",
      warna: "#22c55e",
      titikSiku: [
        { x: 250, y: 315 },
        { x: 10, y: 210 },
      ],
    },
    {
      id: "p21-k3",
      dariId: "p21-ultra",
      pinAsal: "ECHO",
      keId: "p21-esp",
      pinTujuan: "GPIO13",
      warna: "#a855f7",
      titikSiku: [
        { x: 275, y: 330 },
        { x: 10, y: 225 },
      ],
    },
    {
      id: "p21-k4",
      dariId: "p21-rain",
      pinAsal: "AO",
      keId: "p21-esp",
      pinTujuan: "GPIO35",
      warna: "#facc15",
      titikSiku: [
        { x: 501, y: 162 },
        { x: 10, y: 162 },
      ],
    },
    {
      id: "p21-k5",
      dariId: "p21-soil",
      pinAsal: "AOUT",
      keId: "p21-esp",
      pinTujuan: "GPIO34",
      warna: "#f97316",
      titikSiku: [
        { x: 651, y: 174 },
        { x: 10, y: 174 },
      ],
    },
    {
      id: "p21-k6",
      dariId: "p21-esp",
      pinAsal: "GPIO32",
      keId: "p21-motor",
      pinTujuan: "M1",
      warna: "#ef4444",
      titikSiku: [
        { x: 10, y: 345 },
        { x: 475, y: 345 },
      ],
    },
    {
      id: "p21-k7",
      dariId: "p21-motor",
      pinAsal: "ENC_A",
      keId: "p21-esp",
      pinTujuan: "GPIO18",
      warna: "#14b8a6",
      titikSiku: [
        { x: 519, y: 335 },
        { x: 190, y: 162 },
      ],
    },
  ],
  kodePerMcu: {
    "p21-esp": `// ============================================================================
// PROYEK 21: SISTEM MANAJEMEN LAHAN & IRIGASI CERDAS IOT
// ESP32 + GPS NEO-6M + HC-SR04 + RAIN DROP YL-83 + CAPACITIVE SOIL v1.2
// AKTUATOR: POMPA IRIGASI MOTOR DC GEARBOX JGA25-370 (6-PIN ENCODER)
// ============================================================================
#include <Arduino.h>
#include <WiFi.h>
#include <TinyGPSPlus.h>
#include <PubSubClient.h>
#define BLYNK_TEMPLATE_ID "TMPL_IRIGASI_CERDAS_21"
#define BLYNK_AUTH_TOKEN "Token_Irigasi_JGA25_370"
#include <BlynkSimpleEsp32.h>

#define PIN_SOIL_AOUT   34  // Capacitive Soil Moisture Sensor v1.2 (Pin AOUT)
#define PIN_RAIN_AO     35  // Rain Drop Sensor YL-83 (Pin AO)
#define PIN_ULTRA_TRIG  12  // HC-SR04 Trigger
#define PIN_ULTRA_ECHO  13  // HC-SR04 Echo
#define PIN_GPS_RX      16  // GPS NEO-6M (Pin TXD -> RX2 ESP32)
#define PIN_MOTOR_M1    32  // Motor DC Gearbox JGA25-370 (Pin M1 / Driver)
#define PIN_ENCODER_C1  18  // Hall Encoder Phase A JGA25-370

const char* ssid = "HibahIlmu-Guest";
const char* password = "";
WiFiClient espClient;
PubSubClient client(espClient);

bool overridePompaManual = false;

BLYNK_WRITE(V4) {
  overridePompaManual = (param.asInt() == 1);
  digitalWrite(PIN_MOTOR_M1, overridePompaManual ? HIGH : LOW);
}

void setup() {
  Serial.begin(115200);
  Serial2.begin(9600, SERIAL_8N1, PIN_GPS_RX, 17);

  pinMode(PIN_SOIL_AOUT, INPUT);
  pinMode(PIN_RAIN_AO, INPUT);
  pinMode(PIN_ULTRA_TRIG, OUTPUT);
  pinMode(PIN_ULTRA_ECHO, INPUT);
  pinMode(PIN_ENCODER_C1, INPUT);
  pinMode(PIN_MOTOR_M1, OUTPUT);

  WiFi.begin(ssid, password);
  Blynk.begin(BLYNK_AUTH_TOKEN, ssid, password);
  client.setServer("broker.hibahilmu.id", 1883);

  Serial.println("=== [PROYEK 21 READY] SISTEM IRIGASI CERDAS JGA25-370 AKTIF ===");
}

void loop() {
  Blynk.run();

  // 1. Akuisisi Seluruh Sensor Lahan
  int soil = analogRead(PIN_SOIL_AOUT);   // Kelembapan Tanah (%)
  int hujan = analogRead(PIN_RAIN_AO);    // Intensitas Hujan (%)
  int jarak = analogRead(PIN_ULTRA_ECHO); // Jarak Permukaan Air Tandon (cm)

  // 2. Logika Keputusan Irigasi Cerdas:
  // Pompa JGA25-370 MENYALA jika Tanah Kering (< 30%) DAN Tidak Hujan (< 40%) DAN Air Tandon Ada (< 100cm)
  bool butuhSiram = (soil < 30 && hujan < 40 && jarak < 100) || overridePompaManual;

  if (butuhSiram) {
    digitalWrite(PIN_MOTOR_M1, HIGH);
    Serial.println("🚨 [PERINGATAN IRIGASI] Tanah: " + String(soil) + "% (Kering) | Hujan: " + String(hujan) + "% -> Pompa JGA25-370 MENYALA (130 RPM)!");
  } else {
    digitalWrite(PIN_MOTOR_M1, LOW);
    Serial.println("✅ [STANDBY] Tanah: " + String(soil) + "% | Hujan: " + String(hujan) + "% -> Pompa JGA25-370 MATI.");
  }

  // 3. Sinkronisasi ke IoT Cloud Platform (Blynk & MQTT)
  Blynk.virtualWrite(V0, "1.6667, 101.4500");
  Blynk.virtualWrite(V1, soil);
  Blynk.virtualWrite(V2, hujan);
  Blynk.virtualWrite(V3, jarak);
  Blynk.virtualWrite(V4, butuhSiram ? 1 : 0);
  Blynk.virtualWrite(V5, butuhSiram ? "PERINGATAN: KELEMBABAN RENDAH! POMPA MENYALA" : "KONDISI LAHAN AMAN");
  Blynk.virtualWrite(V6, soil);   // Grafik Riwayat Kelembapan Tanah
  Blynk.virtualWrite(V7, hujan);  // Grafik Riwayat Intensitas Hujan
  Blynk.virtualWrite(V8, jarak);  // Grafik Riwayat Level Air Tandon

  client.publish("hibahilmu/iot/proyek21/irigasi", "{\\"soil\\":10,\\"rain\\":0,\\"ultrasonic\\":22,\\"pump\\":\\"ON\\"}");
  delay(800);
}`,
  },
  kodeMicroPythonPerMcu: {
    "p21-esp": `# PROYEK 21 (MicroPython main.py) - Sistem Irigasi Cerdas JGA25-370
from machine import Pin, ADC, UART
import network, time

soil_adc = ADC(Pin(34))
rain_adc = ADC(Pin(35))
motor_m1 = Pin(32, Pin.OUT)
gps_uart = UART(2, baudrate=9600, rx=16, tx=17)

wlan = network.WLAN(network.STA_IF)
wlan.active(True)
wlan.connect("HibahIlmu-Guest", "")

while True:
  soil = soil_adc.read()
  hujan = rain_adc.read()
  if soil < 30 and hujan < 40:
    motor_m1.value(1)
    print("PERINGATAN IRIGASI: Tanah Kering -> Pompa JGA25-370 MENYALA!")
  else:
    motor_m1.value(0)
  time.sleep_ms(800)`,
  },
  blynkWidgets: [
    {
      id: "w-p21-1",
      tipe: "gauge",
      kategoriWidget: "Monitor & Grafik",
      judul: "Kelembapan Tanah (Capacitive v1.2)",
      virtualPin: "V1",
      satuan: "%",
      warna: "rose",
      targetTipeKomponen: "capacitive_soil_v12",
    },
    {
      id: "w-p21-2",
      tipe: "gauge",
      kategoriWidget: "Monitor & Grafik",
      judul: "Deteksi Hujan (Rain Drop YL-83)",
      virtualPin: "V2",
      satuan: "%",
      warna: "sky",
      targetTipeKomponen: "rain_drop_yl83",
    },
    {
      id: "w-p21-3",
      tipe: "gauge",
      kategoriWidget: "Monitor & Grafik",
      judul: "Jarak Air Tandon (HC-SR04)",
      virtualPin: "V3",
      satuan: "cm",
      warna: "amber",
      targetTipeKomponen: "ultrasonik",
    },
    {
      id: "w-p21-4",
      tipe: "switch",
      kategoriWidget: "Kontrol & Input",
      judul: "Pompa Irigasi Motor JGA25-370",
      virtualPin: "V4",
      satuan: "RPM",
      warna: "emerald",
      targetTipeKomponen: "motor_jga25_370",
    },
    {
      id: "w-p21-5",
      tipe: "alarm_notif",
      kategoriWidget: "Telegram & Notifikasi",
      judul: "Peringatan Sistem Irigasi (HP Alert)",
      virtualPin: "V5",
      satuan: "ALERT",
      warna: "rose",
      targetTipeKomponen: "motor_jga25_370",
    },
    {
      id: "w-p21-6",
      tipe: "gps_map",
      kategoriWidget: "Lanjutan & Peta",
      judul: "Peta Lokasi Satelit GPS NEO-6M",
      virtualPin: "V0",
      satuan: "Sat",
      warna: "indigo",
      targetTipeKomponen: "gps_neo6m",
    },
    {
      id: "w-p21-7",
      tipe: "superchart",
      kategoriWidget: "Monitor & Grafik",
      judul: "Grafik Riwayat Kelembapan Tanah",
      virtualPin: "V6",
      satuan: "%",
      warna: "rose",
      targetTipeKomponen: "capacitive_soil_v12",
    },
    {
      id: "w-p21-8",
      tipe: "superchart",
      kategoriWidget: "Monitor & Grafik",
      judul: "Grafik Intensitas Hujan (MH-RD)",
      virtualPin: "V7",
      satuan: "%",
      warna: "sky",
      targetTipeKomponen: "rain_drop_yl83",
    },
    {
      id: "w-p21-9",
      tipe: "superchart",
      kategoriWidget: "Monitor & Grafik",
      judul: "Grafik Level Air Tandon (HC-SR04)",
      virtualPin: "V8",
      satuan: "cm",
      warna: "amber",
      targetTipeKomponen: "ultrasonik",
    },
  ] as any,
};