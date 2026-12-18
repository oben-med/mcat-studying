/*
 * ESP32-S3 side of the TI-84 Plus CE mod.
 *
 * The ESP32-S3 appears to the calculator as a USB CDC serial device.
 * The calc sends one command per line; we answer with lines of at most
 * 26 characters (the calc's home-screen width), then a line holding ".".
 *
 * Arduino IDE settings (Tools menu), board "ESP32S3 Dev Module":
 *   USB Mode:        USB-OTG (TinyUSB)
 *   USB CDC On Boot: Enabled
 *   Partition Scheme: any scheme with OTA (the default one is fine)
 * Flash it over the ESP32-S3 board's own USB port BEFORE wiring it into the
 * calculator. After that, update it over Wi-Fi: press 5 on the calc, then in
 * the Arduino IDE pick the network port "ti84-esp32" and upload.
 *
 * Wi-Fi details go in secrets.h (copy secrets.example.h). It is git-ignored.
 */

#include <Arduino.h>
#include <WiFi.h>
#include <ArduinoOTA.h>

#if __has_include("secrets.h")
#include "secrets.h"
#else
#error "Copy secrets.example.h to secrets.h and fill in your Wi-Fi name and password"
#endif

#if ARDUINO_USB_MODE == 1 || !ARDUINO_USB_CDC_ON_BOOT
#error "Set Tools > USB Mode to 'USB-OTG (TinyUSB)' and USB CDC On Boot to 'Enabled'"
#endif

static const int CALC_COLS = 26;
static bool otaActive = false;

static void reply(const String &text) {
  Serial.println(text.substring(0, CALC_COLS));
}

static void done() {
  Serial.println(".");
  Serial.flush();
}

// ---- Commands ----------------------------------------------------------

static void cmdPing() {
  reply("PONG");
  reply("Uptime " + String(millis() / 1000) + " s");
}

static void cmdInfo() {
  reply(String(ESP.getChipModel()) + " rev " + String(ESP.getChipRevision()));
  reply(String(ESP.getChipCores()) + " cores @ " + String(ESP.getCpuFreqMHz()) + " MHz");
  reply("Flash " + String(ESP.getFlashChipSize() / (1024 * 1024)) + " MB");
  reply("PSRAM " + String(ESP.getPsramSize() / 1024) + " KB");
  reply("Free heap " + String(ESP.getFreeHeap() / 1024) + " KB");
  reply("MAC " + WiFi.macAddress());
}

static void cmdScan() {
  if (otaActive) { ArduinoOTA.end(); otaActive = false; }
  WiFi.mode(WIFI_STA);
  WiFi.disconnect();
  int n = WiFi.scanNetworks();
  if (n <= 0) {
    reply(n == 0 ? "No networks found" : "Scan failed");
  } else {
    reply(String(n) + " networks");
    for (int i = 0; i < n && i < 30; i++) {
      // "-67 * MyNetwork"  (* = secured)
      String lock = WiFi.encryptionType(i) == WIFI_AUTH_OPEN ? "  " : "* ";
      reply(String(WiFi.RSSI(i)) + " " + lock + WiFi.SSID(i));
    }
  }
  WiFi.scanDelete();
  WiFi.mode(WIFI_OFF);   // save the calculator's battery
}

// Put your own feature here: it runs when you press 4 on the calc.
static void cmdRun() {
  reply("Custom task ran.");
  reply("Edit cmdRun() in the");
  reply("ESP32 sketch.");
}

// Join Wi-Fi and wait for a firmware upload from the Arduino IDE.
// Stays on until the upload finishes (the ESP32 then reboots) or the calc
// program quits (power off).
static void cmdOta() {
  if (otaActive) {
    reply("Already waiting.");
    reply("IP " + WiFi.localIP().toString());
    return;
  }
  reply("Joining Wi-Fi...");
  Serial.flush();
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASS);
  unsigned long start = millis();
  while (WiFi.status() != WL_CONNECTED && millis() - start < 15000) delay(100);
  if (WiFi.status() != WL_CONNECTED) {
    reply("Could not join Wi-Fi.");
    reply("Check secrets.h.");
    WiFi.mode(WIFI_OFF);
    return;
  }
  ArduinoOTA.setHostname("ti84-esp32");
  ArduinoOTA.setPassword(OTA_PASS);
  ArduinoOTA.begin();
  otaActive = true;
  reply("Ready for upload.");
  reply("IP " + WiFi.localIP().toString());
  reply("Arduino IDE: Port >");
  reply("ti84-esp32, then Upload.");
  reply("Keep this screen open.");
}

static void handle(String cmd) {
  cmd.trim();
  cmd.toUpperCase();
  if (cmd == "PING")      cmdPing();
  else if (cmd == "INFO") cmdInfo();
  else if (cmd == "SCAN") cmdScan();
  else if (cmd == "RUN")  cmdRun();
  else if (cmd == "OTA")  cmdOta();
  else if (cmd.length())  reply("Unknown: " + cmd);
  done();
}

// ---- Main --------------------------------------------------------------

void setup() {
  Serial.begin(115200);  // baud is ignored on USB CDC
  WiFi.mode(WIFI_OFF);
}

void loop() {
  if (otaActive) ArduinoOTA.handle();
  static String line;
  while (Serial.available()) {
    char c = (char)Serial.read();
    if (c == '\n' || c == '\r') {
      if (line.length()) handle(line);
      line = "";
    } else if (line.length() < 64) {
      line += c;
    }
  }
  delay(2);
}
