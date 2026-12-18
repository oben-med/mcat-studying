# ESP32-S3 inside a TI-84 Plus CE

The ESP32-S3 lives inside the calculator. It runs off the calculator's own
battery, so charging the calc through its mini-USB port charges the ESP32 too.
It's switched on by a calculator program:

```
[prgm] → ESP32 → ENTER
   │
   ├─ calc goes into USB host mode → puts 5 V on VBUS
   │      └─ VBUS turns on a power switch → ESP32-S3 boots from the calc battery
   ├─ ESP32-S3 shows up as a USB serial device → menu: Ping / Info / Wi-Fi scan / Custom
   └─ CLEAR → usb_Cleanup() → VBUS off → ESP32-S3 off (draws nothing)
```

```
ti84-esp32/
├── calc/                 TI-84 Plus CE program (C, CE toolchain)
│   ├── src/main.c
│   ├── makefile
│   └── bin/ESP32.8xp     ready to send to the calc
└── esp32/ti84_bridge/    ESP32-S3 firmware (Arduino)
    └── ti84_bridge.ino
```

---

## 1. Why it's wired this way

- **The CE has no I/O link port.** Its only data connection is the USB port,
  so the ESP32 has to talk to it over USB.
- **The calc's USB port is really a mini-AB (OTG) socket.** The calc reads the
  socket's **ID pin**. With ID grounded, it acts as USB **host**. With ID
  floating (a normal PC cable), it acts as a **device**. The CE C USB driver
  (`usbdrvce`) can't force host mode in software, and as host it turns on 5 V
  VBUS.
- **The ESP32-S3 has native USB** (GPIO19 = D−, GPIO20 = D+) and can act as a
  USB CDC serial device. The calc's `srldrvce` library speaks CDC, so no extra
  USB chip is needed.
- **The calc's VBUS only supplies the "on" signal, not the power.** Wi-Fi bursts
  draw 300–500 mA, which is more than the calc's host-mode VBUS is meant to
  supply. The ESP32 runs from the calc battery through a switch that VBUS
  controls.

## 2. Parts

| Ref | Part | Example | Job |
|---|---|---|---|
| U1 | ESP32-S3 board | Seeed XIAO ESP32S3, or any small S3 board where you can reach D+/D− (GPIO20/GPIO19) | The ESP32 |
| U2 | 3.3 V regulator, ≥ 500 mA | Buck-boost (TPS63001, Pololu S7V8F3) or a low-dropout LDO (XC6220, ME6211). Skip it with the XIAO: feed its BAT pads. | Battery → 3.3 V |
| U3 | USB 2.0 analog switch with **power-off (I_off) protection** | TI TS3USB221 family. Check I_off in the datasheet. | Connects or disconnects the ESP32 from the calc's D+/D− |
| Q1 | P-MOSFET, logic level | AO3401A (SOT-23) | Battery power switch |
| Q2, Q5 | N-MOSFET | 2N7002 (SOT-23) | Q1 turns on only if VBUS **and** ESP mode |
| Q3 | N-MOSFET | 2N7002 | Grounds the ID pin in ESP mode |
| Q4 | N-MOSFET | 2N7002 | Inverts MODE for U3's active-low OE |
| SW1 | SPDT slide switch, tiny | any 2–3 mm SMD slide switch | ESP / USB mode |
| R1 | 100 kΩ | | Q1 gate pull-up (keeps Q1 off) |
| R2 | 1 MΩ | | Q2 gate pull-down |
| R3 | 1 MΩ | | MODE pull-down |
| R4 | 100 kΩ | | U3 OE pull-up (keeps U3 off) |
| C1 | 470 µF low-ESR | | Wi-Fi current bursts, at U2's output or U1's 3V3 |
| C2, C3 | 10 µF + 100 nF | | Decoupling at U2 and U3 |
| | 30 AWG Kynar wire, Kapton tape | | |

### Board notes: ESP32-S3 camera board (USB-C, flash LED on GPIO3, charging circuit)

- **D+/D− are only on the USB-C connector** (GPIO20 = D+, GPIO19 = D−). Wire U3
  channel 1 to the connector pins: **D+ = A6/B6, D− = A7/B7** (usually tied
  together on the board; confirm with a meter). Thinner option: flash first,
  then desolder the USB-C connector and solder to its bare pads.
- **Power (ESP32S3 CAM V1.1):** the white 2-pin plug on the front is the
  battery connector. Its pads are on the back, beside pins 48/1, with "+" toward
  48 (confirm: the − pad beeps to GND). Connect SW_BAT → "+", GND → "−", and skip
  U2. You can remove the plug and solder to the pads to save height.
  **Check the onboard 3.3 V regulator first:** if it's an AMS1117 (about 1.1 V
  dropout), the board browns out on a Li-ion. In that case feed an external
  buck-boost's 3.3 V into the **3V3** pin instead. Test: put 3.7 V on the battery
  pads, run a Wi-Fi scan, and 3V3 must stay ≥ 3.0 V. Leave **5V unconnected**.
- The 4 pads above the USB-C (GND / 5V / 47 / 48) are an empty add-on connector
  footprint, not USB.
- **Never plug a cable into its USB-C once it's wired in:** the board's charger
  would push current back through Q1's body diode into the calc battery.
  Disconnect the battery wire first if you must.
- **Updates go over Wi-Fi** (calc menu option 5), so no reflash wires are needed.
  As a backup only: GPIO43 (TX), GPIO44 (RX), GPIO0 (BOOT), RST and GND allow
  UART flashing if a bad update ever breaks Wi-Fi.
- Leave the camera off and skip header pins. Leave the strapping pins GPIO0,
  GPIO3 and GPIO46 unconnected, except GPIO0 for flashing.

## Quick build: ESP32S3 CAM V1.1 (recommended)

This simpler version uses a **3PDT (3-pole, 2-position) mini slide switch** in
place of the USB switch chip. Two poles switch D+/D− and the third makes MODE.
It drops U3, Q4, R4, C3 and the regulator.

**Parts:** 3PDT mini slide switch · AO3401A ×1 (Q1) · 2N7002 ×3 (Q2, Q3, Q5) ·
100 kΩ ×1 (R1) · 1 MΩ ×2 (R2, R3) · 220–470 µF low-ESR cap (C1) · 30 AWG wire.

**SOT-23 pinout** (AO3401A and 2N7002 are the same): with the single pin pointing
up, the bottom-left pin is **1 = Gate**, bottom-right is **2 = Source**, and the
top pin is **3 = Drain**.

**Points on the ESP board:**
- Battery "+" / "−" pads (back, beside pins 48/1; − beeps to GND).
- USB-C D+/D−: the 4 middle pins of the 12 along the connector's edge are
  D−, D+, D−, D+ (pins 5 & 7 are bridged, as are 6 & 8). Solder one wire to
  pin 6 and one to pin 7. If the calc doesn't detect the ESP32, swap them.
  A swap does no damage.

**Nets.** Every item in a row gets wired together:

| Net | Connects |
|---|---|
| **BAT+** | calc battery + · Q1 source · R1 · switch pole C, ESP side |
| **GND** | calc battery − · calc USB pin 5 · ESP battery "−" · Q3 source · Q5 source · R2 · R3 · switch pole C, USB side · C1 − |
| **MODE** | switch pole C, middle · R3 · Q3 gate · Q5 gate |
| **VBUS** | calc USB pin 1 · Q2 gate · R2 |
| **Q1 GATE** | Q1 gate · R1 · Q2 drain |
| *(link)* | Q2 source · Q5 drain |
| **SW_BAT** | Q1 drain · ESP battery "+" · C1 + |
| **ID** | calc USB pin 4 · Q3 drain |
| **D+** | calc USB pin 3 → switch pole A middle; pole A, ESP side → ESP USB-C D+ |
| **D−** | calc USB pin 2 → switch pole B middle; pole B, ESP side → ESP USB-C D− |

Leave unconnected: the USB-side throws of poles A and B, the ESP board's 5V pin
and its USB-C VBUS.

Firmware updates go over Wi-Fi (calc menu option 5), so no reflash wires are
needed.

**Build order**
1. Flash the firmware over the USB-C. Test `PING` in a serial monitor.
2. Regulator check: put 3.7 V on the battery pads and run a Wi-Fi scan. 3V3 must
   stay ≥ 3.0 V.
3. Build the power part only (BAT+, GND, MODE, VBUS, Q1 GATE, link, SW_BAT, ID).
   Test it: switch on ESP, run `ESP32` on the calc. SW_BAT should go to battery
   voltage, then 0 V after CLEAR. With the switch on USB, it stays 0 V.
4. Add D+/D−. Run `ESP32`, then press 1. You should see PONG.
5. Insulate with Kapton tape, route the wires, close the case.

## 3. Solder points on the calculator

**Mini-USB socket** (5 pins in a row, standard mini-USB numbering). Confirm with
a multimeter: pin 5 beeps to GND (the battery −), and pin 1 reads 5 V while a
charger is plugged in.

| Pin | Signal |
|---|---|
| 1 | VBUS (5 V) |
| 2 | D− |
| 3 | D+ |
| 4 | ID |
| 5 | GND |

**Battery:** BAT+ and BAT− at the battery contacts on the calc's board. Solder
here, after the battery pack's own protection. Measure 3.0–4.2 V between them
before you attach anything.

## 4. Wiring, connection by connection

Every GND below is the same node: calc battery − / USB pin 5.

**A. Mode switch (always powered from the battery)**

| From | To |
|---|---|
| SW1 common | **MODE** net |
| SW1 "ESP" throw | BAT+ |
| SW1 "USB" throw | GND |
| R3 (1 MΩ) | MODE → GND |

**B. ID pin: lets the calc become USB host in ESP mode**

| From | To |
|---|---|
| Q3 gate | MODE |
| Q3 drain | USB pin 4 (ID) |
| Q3 source | GND |

**C. Power switch: ESP32 gets battery power only when VBUS is on AND the switch is on ESP**

| From | To |
|---|---|
| Q1 source | BAT+ |
| Q1 drain | **SW_BAT** net → U2 input (or XIAO BAT+ pad) |
| R1 (100 kΩ) | Q1 gate → BAT+ |
| Q1 gate | Q2 drain |
| Q2 gate | USB pin 1 (VBUS) |
| R2 (1 MΩ) | Q2 gate → GND |
| Q2 source | Q5 drain |
| Q5 gate | MODE |
| Q5 source | GND |
| U2 output | **3V3** net → U1 3V3 pin (skip with the XIAO: it makes its own 3V3) |
| U2 GND, U1 GND (or XIAO BAT−) | GND |
| C1 | 3V3 → GND, right at U1 |

**D. USB data: connects the ESP32 to the calc's D+/D− only in ESP mode**

| From | To |
|---|---|
| U3 common D+ | USB pin 3 (D+) |
| U3 common D− | USB pin 2 (D−) |
| U3 channel-1 D+ | U1 GPIO20 (D+) |
| U3 channel-1 D− | U1 GPIO19 (D−) |
| U3 SEL | GND (always channel 1) |
| U3 VCC | 3V3, with C3 (100 nF) to GND |
| U3 GND | GND |
| U3 OE (active low) | Q4 drain |
| R4 (100 kΩ) | U3 OE → 3V3 |
| Q4 gate | MODE |
| Q4 source | GND |

Leave U1's own 5 V / VBUS pin **unconnected**.

**Wiring tips**
- Keep the D+/D− wires short, a few cm at most, and twist them together.
- Wire D+/D− last, after the power side passes the bench tests.
- Insulate everything with Kapton tape. Keep parts off the LCD and its ribbon
  cable, and check that the back cover closes without pressing on anything.

**What each mode does**

| Switch | Calc | Result |
|---|---|---|
| USB | anything | ID floating, U3 off, Q5 off → port works as stock (charging, TI Connect). ESP32 stays off even with a charger plugged in. |
| ESP | idle | ID grounded, VBUS off → ESP32 off. Draws ~4 µA through R3. |
| ESP | `ESP32` program running | Calc is host, VBUS on → Q2 + Q5 pull Q1's gate low → ESP32 powered, U3 connects it. |

## 5. Rules for using it

1. **Charge or connect to a PC only in USB mode.** In ESP mode, while the program
   runs, the calc drives VBUS itself, and a charger would back-feed it.
2. Battery cost: the ESP32-S3 draws about 40–80 mA with Wi-Fi off and 100–300 mA
   with Wi-Fi on. The firmware turns Wi-Fi off after each scan.
3. The ESP32 runs only while the program runs, so it draws no standby power.

## 6. Bench tests (do these before closing the case)

- [ ] **Idle VBUS in ESP mode.** Set the switch to ESP, leave the calc on the
      home screen, and measure USB pin 1. It should be 0 V. If the OS powers
      VBUS whenever ID is grounded, the ESP32 stays on, so keep the switch on
      USB except when you're using it. I couldn't confirm how the OS behaves here.
- [ ] SW_BAT: battery voltage while the program runs, 0 V after CLEAR.
- [ ] SW_BAT stays 0 V in USB mode with a charger plugged in.
- [ ] 3V3 stays above 3.0 V during a Wi-Fi scan (menu option 3). If it dips, add capacitance at C1.
- [ ] USB mode: the calc still charges, and TI Connect CE still sees it.

## 7. Software

### ESP32-S3 firmware

1. Copy `secrets.example.h` to `secrets.h` in the sketch folder and fill in your
   Wi-Fi name, password and an update password. `secrets.h` is git-ignored.
2. Arduino IDE → Boards Manager → **esp32 by Espressif**.
3. Board: **ESP32S3 Dev Module** (or XIAO_ESP32S3).
   **Tools → USB Mode: USB-OTG (TinyUSB)**, **USB CDC On Boot: Enabled**.
   The sketch won't compile with the wrong settings, on purpose.
   Keep a **Partition Scheme with OTA** (the default is fine).
4. Flash `esp32/ti84_bridge/ti84_bridge.ino` over the board's own USB port
   **before** wiring it in. This first flash must be over USB.

**Later updates over Wi-Fi:**
1. Switch on ESP, run `ESP32` on the calc, press **5**. The calc shows the
   ESP32's IP address. Leave that screen open: the ESP32 is only powered while
   the program runs.
2. Arduino IDE → **Tools → Port** → network port **ti84-esp32** (or its IP).
   Click **Upload** and enter your update password.
3. The ESP32 reboots when the upload finishes, and the calc shows
   "ESP32 disconnected". Press CLEAR and run `ESP32` again.

Your PC and the ESP32 must be on the same Wi-Fi network. If a bad update ever
breaks Wi-Fi, you'll need the USB-C port or UART pins to recover.

Test it on a PC first: open a serial monitor and type `PING`, `INFO`, `SCAN` or
`RUN` (`OTA` needs Wi-Fi details in secrets.h). Each reply ends with a line containing only `.`.

### Calculator program

1. Install the **CE C libraries** (`clibs.8xg`) on the calc:
   <https://github.com/CE-Programming/libraries/releases>. The program needs
   `usbdrvce`, `srldrvce` and `keypadc`.
2. Send `calc/bin/ESP32.8xp` with TI Connect CE.
3. On OS 5.5 or later, TI blocks C/assembly programs. Use **arTIfiCE** (and
   optionally **Cesium** as a launcher) from Cemetech to run them.
4. Set the switch to ESP, then **[prgm] → ESP32 → ENTER**. Press **1–5** to run a
   command, **UP/DOWN** to scroll, and **CLEAR** to go back or quit.

To rebuild after changes, install CEdev
(<https://github.com/CE-Programming/toolchain/releases>), then:

```
cd calc && make            # → bin/ESP32.8xp
```

**Apps menu:** `make APPLICATION=YES` builds `ESP32.8ek` (this works). The stock
OS only installs TI-signed apps, though, so getting it into the Apps menu needs
a community app installer. The [prgm] version is the simple, reliable route.

### Adding your own features

- **ESP32 side:** add a command in `handle()` and print lines of up to 26
  characters with `reply()`. End with `done()`, which is already called for you.
- **Calc side:** add a key and a command string in the main loop of `main.c`.

Example ideas: an NTP clock sync, a weather lookup over your Wi-Fi, BLE
scanning, or sending a list of numbers from the calc to the ESP32 for logging.
