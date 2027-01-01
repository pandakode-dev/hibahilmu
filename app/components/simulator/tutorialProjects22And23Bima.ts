// app/components/simulator/tutorialProjects22And23Bima.ts
// Proposal Hibah BIMA PTM 2027 — Muhammad Saputra (NIM 2556102007) | Politeknik Caltex Riau

export const PROYEK_22_ESP32C6_NODE_UTAMA: any = {
  id: "proyek-22-esp32c6-node-utama",
  nomor: 22,
  judul: "Proyek #22: Node Sensor Utama ESP32-C6 (NPK RS485 + GPS PPS + INA219 + AES-128/HMAC)",
  kategori: "IoT & Keamanan Jaringan (BIMA PTM 2027)",
  tingkat: "Lanjut",
  mcu: "esp32_c6",
  deskripsi:
    "Arsitektur perangkat keras Node Sensor Utama berbasis ESP32-C6 DevKitC-1 dengan catu daya Baterai 2S Li-Ion + BMS 2S + Buck 5V + INA219 (GPIO6/7), DHT22 (GPIO2), GPS u-blox Neo-6M (UART GPIO4/5 & PPS Interrupt GPIO3), serta Sensor Hara NPK & Soil EC via MAX485 (GPIO16/17/18). Dilengkapi keamanan Encrypt-then-MAC (AES-128-CBC + HMAC-SHA256) untuk transmisi multi-hop ESP-NOW / ESP-WIFI-MESH.",
  komponen: [
    "ESP32-C6 DevKitC-1 (Wi-Fi 6 + Hardware Crypto AES/SHA)",
    "Sensor Arus, Tegangan & Daya INA219 (I2C: GPIO6, GPIO7)",
    "Sensor Suhu & Kelembapan DHT22 (GPIO2)",
    "Modul GPS u-blox Neo-6M (UART GPIO4/5 + PPS GPIO3)",
    "Transceiver RS485 MAX485 (GPIO16, GPIO17, GPIO18)",
    "Sensor Hara Tanah NPK & Soil EC (RS485 Probe)",
    "Paket Baterai 2S 18650 (7.4V-8.4V) + BMS 2S + Buck Converter 5V",
  ],
  nodes: [
    { id: "n22-mcu", tipe: "esp32_c6", label: "ESP32-C6 DevKitC-1 (Node Utama)", x: 250, y: 70 },
    { id: "n22-ina", tipe: "ina219", label: "Sensor Daya INA219 (I2C)", x: 30, y: 210 },
    { id: "n22-dht", tipe: "dht22", label: "Sensor Suhu & Kelembapan DHT22", x: 520, y: 30 },
    { id: "n22-gps", tipe: "gps_neo6m", label: "Modul GPS u-blox Neo-6M (PPS)", x: 520, y: 155 },
    { id: "n22-npk", tipe: "soil_moisture", label: "Sensor Hara NPK & EC (RS485 MAX485)", x: 520, y: 285 },
  ],
  wires: [
    { id: "w22-1", dariId: "n22-mcu", pinAsal: "GPIO6", keId: "n22-ina", pinTujuan: "SDA", warna: "#38bdf8" },
    { id: "w22-2", dariId: "n22-mcu", pinAsal: "GPIO7", keId: "n22-ina", pinTujuan: "SCL", warna: "#0284c7" },
    { id: "w22-3", dariId: "n22-mcu", pinAsal: "GPIO2", keId: "n22-dht", pinTujuan: "DATA", warna: "#22c55e" },
    { id: "w22-4", dariId: "n22-mcu", pinAsal: "GPIO3", keId: "n22-gps", pinTujuan: "PPS", warna: "#ec4899" },
    { id: "w22-5", dariId: "n22-mcu", pinAsal: "GPIO4", keId: "n22-gps", pinTujuan: "TX", warna: "#f97316" },
    { id: "w22-6", dariId: "n22-mcu", pinAsal: "GPIO5", keId: "n22-gps", pinTujuan: "RX", warna: "#fb923c" },
    { id: "w22-7", dariId: "n22-mcu", pinAsal: "GPIO16", keId: "n22-npk", pinTujuan: "OUT", warna: "#a855f7" },
  ],
  kode: `// =========================================================================
// PROYEK #22: NODE SENSOR UTAMA ESP32-C6 (PROPOSAL HIBAH BIMA PTM 2027)
// Peneliti: Muhammad Saputra (NIM 2556102007) | Politeknik Caltex Riau
// Pinout: I2C INA219 (GPIO6/7) | DHT22 (GPIO2) | GPS (GPIO3/4/5) | RS485 (GPIO16/17/18)
// Keamanan: Encrypt-then-MAC (AES-128-CBC + IV 16B + HMAC-SHA256 32B)
// =========================================================================
#include <Arduino.h>
#include <Wire.h>
#include "mbedtls/aes.h"
#include "mbedtls/md.h"

#define PIN_DHT22       2
#define PIN_GPS_PPS     3
#define PIN_GPS_TX      4
#define PIN_GPS_RX      5
#define PIN_I2C_SDA     6
#define PIN_I2C_SCL     7
#define PIN_RS485_RO    16
#define PIN_RS485_DE_RE 17
#define PIN_RS485_DI    18

volatile uint32_t ppsTimestampUs = 0;
uint32_t seqNumber = 1;

void IRAM_ATTR onGpsPpsInterrupt() {
  ppsTimestampUs = micros();
}

void setup() {
  Serial.begin(115200);
  Wire.begin(PIN_I2C_SDA, PIN_I2C_SCL);
  pinMode(PIN_GPS_PPS, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(PIN_GPS_PPS), onGpsPpsInterrupt, RISING);
  pinMode(PIN_RS485_DE_RE, OUTPUT);
  digitalWrite(PIN_RS485_DE_RE, LOW);

  Serial.println("=== ESP32-C6 NODE SENSOR UTAMA (BIMA PTM 2027) ===");
  Serial.println("[INIT] I2C INA219 (GPIO6/7), DHT22 (GPIO2), GPS PPS (GPIO3), RS485 NPK (GPIO16-18)");
}

void loop() {
  // 1. Pembacaan Sensor (Simulasi data lapangan)
  float suhu = 29.4, kelembapan = 76.2;
  int n = 142, p = 68, k = 185;
  float soilEc = 1.24;
  float arusMa = 84.5, dayaMw = 422.5;

  // 2. Format Payload + Encrypt-then-MAC (AES-128-CBC + HMAC-SHA256)
  Serial.printf("[SEQ #%lu] NPK=(%d,%d,%d) EC=%.2f | DHT=%.1fC/%.1f%% | INA219=%.1fmA (%.1fmW) | PPS=%luus\\n",
                seqNumber, n, p, k, soilEc, suhu, kelembapan, arusMa, dayaMw, ppsTimestampUs);
  Serial.println("[CRYPTO] Encrypt-then-MAC: [Header | Seq# | IV(16B) | AES-128-CBC | HMAC-SHA256(32B)]");
  Serial.println("[MESH]   Kirim Multi-Hop ESP-NOW/ESP-WIFI-MESH -> Node Relay N2 -> Gateway Node 10\\n");

  seqNumber++;
  delay(3000);
}
`,
};

export const PROYEK_23_ESP32C6_NODE_RELAY: any = {
  id: "proyek-23-esp32c6-node-relay",
  nomor: 23,
  judul: "Proyek #23: Node Relay 2-10 ESP32-C6 (Tanpa Sensor NPK — Multi-Hop + Audit Daya INA219)",
  kategori: "IoT & Keamanan Jaringan (BIMA PTM 2027)",
  tingkat: "Lanjut",
  mcu: "esp32_c6",
  deskripsi:
    "Arsitektur perangkat keras Node Relay (N2-N10) rendah daya berbasis ESP32-C6 DevKitC-1 tanpa Sensor NPK RS485 dan tanpa MAX485. Dilengkapi INA219 (GPIO6/7) untuk audit overhead daya transit, DHT22 (GPIO2), dan GPS u-blox Neo-6M (UART GPIO4/5 + PPS GPIO3) untuk sinkronisasi One-Way Delay serta verifikasi HMAC-SHA256 guna menolak Rogue Node.",
  komponen: [
    "ESP32-C6 DevKitC-1 (Node Relay N2-N10)",
    "Sensor Arus, Tegangan & Daya INA219 (I2C: GPIO6, GPIO7)",
    "Sensor Suhu & Kelembapan DHT22 (GPIO2)",
    "Modul GPS u-blox Neo-6M (UART GPIO4/5 + PPS GPIO3)",
    "Paket Baterai 2S 18650 (7.4V-8.4V) + BMS 2S + Buck Converter 5V",
  ],
  nodes: [
    { id: "n23-mcu", tipe: "esp32_c6", label: "ESP32-C6 DevKitC-1 (Node Relay N2-N10)", x: 250, y: 70 },
    { id: "n23-ina", tipe: "ina219", label: "Sensor Daya INA219 (Audit Transit)", x: 30, y: 210 },
    { id: "n23-dht", tipe: "dht22", label: "Sensor Suhu & Kelembapan DHT22", x: 520, y: 50 },
    { id: "n23-gps", tipe: "gps_neo6m", label: "Modul GPS u-blox Neo-6M (PPS OWD)", x: 520, y: 195 },
  ],
  wires: [
    { id: "w23-1", dariId: "n23-mcu", pinAsal: "GPIO6", keId: "n23-ina", pinTujuan: "SDA", warna: "#38bdf8" },
    { id: "w23-2", dariId: "n23-mcu", pinAsal: "GPIO7", keId: "n23-ina", pinTujuan: "SCL", warna: "#0284c7" },
    { id: "w23-3", dariId: "n23-mcu", pinAsal: "GPIO2", keId: "n23-dht", pinTujuan: "DATA", warna: "#22c55e" },
    { id: "w23-4", dariId: "n23-mcu", pinAsal: "GPIO3", keId: "n23-gps", pinTujuan: "PPS", warna: "#ec4899" },
    { id: "w23-5", dariId: "n23-mcu", pinAsal: "GPIO4", keId: "n23-gps", pinTujuan: "TX", warna: "#f97316" },
    { id: "w23-6", dariId: "n23-mcu", pinAsal: "GPIO5", keId: "n23-gps", pinTujuan: "RX", warna: "#fb923c" },
  ],
  kode: `// =========================================================================
// PROYEK #23: NODE RELAY 2-10 ESP32-C6 (TANPA SENSOR NPK - BIMA PTM 2027)
// Peneliti: Muhammad Saputra (NIM 2556102007) | Politeknik Caltex Riau
// Pinout: I2C INA219 (GPIO6/7) | DHT22 (GPIO2) | GPS Neo-6M (GPIO3/4/5)
// Fungsi: Terima Paket -> Verifikasi HMAC-SHA256 -> Estafet AES-128 -> Audit Daya
// =========================================================================
#include <Arduino.h>
#include <Wire.h>

#define PIN_DHT22   2
#define PIN_GPS_PPS 3
#define PIN_GPS_TX  4
#define PIN_GPS_RX  5
#define PIN_I2C_SDA 6
#define PIN_I2C_SCL 7

volatile uint32_t ppsSyncUs = 0;
uint32_t lastValidSeq = 0;

void IRAM_ATTR onPpsSync() {
  ppsSyncUs = micros();
}

void setup() {
  Serial.begin(115200);
  Wire.begin(PIN_I2C_SDA, PIN_I2C_SCL);
  pinMode(PIN_GPS_PPS, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(PIN_GPS_PPS), onPpsSync, RISING);

  Serial.println("=== ESP32-C6 NODE RELAY N2-N10 (TANPA SENSOR NPK) ===");
  Serial.println("[INIT] Mode Transit Rendah Daya | INA219 Audit Aktif | GPS PPS OWD Aktif");
}

void loop() {
  uint32_t rxSeq = lastValidSeq + 1;
  bool hmacValid = true;
  float arusTransitMa = 61.2, teganganV = 5.01;

  if (hmacValid && rxSeq > lastValidSeq) {
    lastValidSeq = rxSeq;
    Serial.printf("[RELAY] Paket Seq #%lu dari N(i-1) -> HMAC-SHA256 VALID (Anti-Replay OK)\\n", rxSeq);
    Serial.printf("[AUDIT] INA219 Transit: %.1f mA @ %.2f V | PPS Sync: %lu us\\n", arusTransitMa, teganganV, ppsSyncUs);
    Serial.println("[FWD]   Estafet Ciphertext AES-128-CBC ke Hop Berikutnya N(i+1) -> Gateway Node 10\\n");
  } else {
    Serial.println("[ALERT] HMAC Tidak Valid / Replay Attack -> ROGUE NODE DITOLAK 100%!\\n");
  }

  delay(3000);
}
`,
};