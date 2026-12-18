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

| Part | Example | Why |
|---|---|---|
| ESP32-S3 board, small | Seeed XIAO ESP32S3 (21 × 17.5 mm), or a bare ESP32-S3-MINI-1 module | Native USB, Wi-Fi/BLE |
| 3.3 V regulator, ≥ 500 mA | Buck-boost (TPS63001, or a Pololu S7V8F3 board), or a low-dropout LDO (XC6220, ME6211) | The battery runs 3.0–4.2 V |
| P-MOSFET, logic level | AO3401A (SOT-23) | Battery high-side switch |
| N-MOSFET | 2N7002 or AO3400 (SOT-23) | ×2: one drives the P-FET, one grounds ID |
| USB 2.0 analog switch with enable | TI TS3USB221 | Connects or disconnects the ESP32 from the D+/D− lines |
| Tiny slide switch, SPDT | any 2–3 mm SMD slide switch | **ESP / USB** mode selector |
| Resistors | 100 kΩ ×3, 1 MΩ ×1 | Pull-ups and pull-downs |
| Capacitors | 100–470 µF low-ESR + 10 µF + 100 nF | Wi-Fi current bursts |
| Wire | 30 AWG Kynar wire, Kapton tape | Inside the case |

With the XIAO ESP32S3, you can feed its **BAT+ / BAT− pads** from the switched
battery and use its onboard 3.3 V regulator. Then you don't need a separate
regulator. Leave its 5 V pin unconnected so its charger stays idle.

## 3. Schematic

```
 CALC BATTERY + (3.0–4.2 V) ──┬─────────────── S ┐
                              │                    AO3401A (P-FET)
                            100k                D ┴──┬── 3.3 V regulator IN ──► ESP32 3V3
                              │                       │    (or XIAO BAT+)
                              ├──── G (P-FET)       470µF
                              │                       │
                              D                      GND
                         2N7002 #1 (N-FET)
                              S── GND
                              G──┬── calc VBUS (5 V only while the launcher runs)
                                1M
                                 │
                                GND

 MODE switch (SPDT):  ESP position → MODE = 3.3 V     USB position → MODE = GND
                      (100k pull-down on MODE)

 2N7002 #2:   G ← MODE,  D → calc USB ID pin,  S → GND          (ID grounded in ESP mode)

 TS3USB221:   D+ / D−   ← tapped onto the calc's USB D+ / D− (at the connector pins)
              1D+ / 1D− → ESP32-S3 GPIO20 (D+) / GPIO19 (D−)
              SEL → GND (always channel 1)
              OE  ← inverted MODE: low = connected, so ESP mode connects the ESP32
              VCC ← regulated 3.3 V

 Calc battery − ────────────── common GND for everything
```

How it behaves:

| Mode switch | Calc state | Result |
|---|---|---|
| **USB** | anything | ID floating, ESP32 disconnected from D+/D−. The port works as stock: charging, TI Connect, unit-to-unit link. |
| **ESP** | idle | ID grounded, VBUS off → ESP32 off, ~0 µA. |
| **ESP** | `ESP32` program running | Calc is USB host, VBUS on → ESP32 powered and connected. |

Notes:
- The switch is unpowered whenever the ESP32 is off, so its datasheet must list
  **power-off (I_off) protection**. Otherwise it can load the calc's D+/D− in
  USB mode. Check this before ordering.
- OE needs an inverter (one more 2N7002 + 100k pull-up), or use a switch IC with
  an active-high enable.
- Tap D+/D− with **short** wires, a few cm at most, and twist the pair. Full speed
  (12 Mbps) tolerates this. The unused connector is a small stub.
- Tap the battery at the battery terminals on the board, not before the calc's
  battery protection.

## 4. Rules for using it

1. **Charge or connect to a PC only in USB mode.** In ESP mode, while the program
   runs, the calc drives VBUS itself. A charger plugged in at the same time would
   back-feed it.
2. Battery cost: the ESP32-S3 draws about 40–80 mA with Wi-Fi off and 100–300 mA
   with Wi-Fi on. The calc's 1200 mAh battery gives a few hours of ESP32 use on
   top of normal calc use. The firmware turns Wi-Fi off after each scan.
3. The ESP32 runs only while the program runs, so it draws no standby power.

## 5. Bench tests (do these before closing the case)

- [ ] **Idle VBUS in ESP mode.** Set the switch to ESP, leave the calc on the home
      screen, and measure VBUS. It should be 0 V. If the OS powers VBUS whenever
      ID is grounded, the ESP32 will stay on. In that case only use ESP mode
      while you're using it. I couldn't confirm how the OS behaves here.
- [ ] Measure the P-FET output: battery voltage while the program runs, 0 V after
      CLEAR.
- [ ] Check 3.3 V at the ESP32 during a Wi-Fi scan with a scope or a min/max meter.
      It should stay above 3.0 V. If it dips, add bulk capacitance.
- [ ] USB mode: the calc still charges, and TI Connect CE still sees it.

## 6. Software

### ESP32-S3 firmware

1. Arduino IDE → Boards Manager → **esp32 by Espressif**.
2. Board: **ESP32S3 Dev Module** (or XIAO_ESP32S3).
   **Tools → USB Mode: USB-OTG (TinyUSB)**, **USB CDC On Boot: Enabled**.
   The sketch won't compile with the wrong settings, on purpose.
3. Flash `esp32/ti84_bridge/ti84_bridge.ino` over the board's own USB port
   **before** wiring it in. For later updates, leave the UART pads (GPIO43/44),
   BOOT (GPIO0) and GND reachable, or add ArduinoOTA.

Test it on a PC first: open a serial monitor and type `PING`, `INFO`, `SCAN` or
`RUN`. Each reply ends with a line containing only `.`.

### Calculator program

1. Install the **CE C libraries** (`clibs.8xg`) on the calc:
   <https://github.com/CE-Programming/libraries/releases>. The program needs
   `usbdrvce`, `srldrvce` and `keypadc`.
2. Send `calc/bin/ESP32.8xp` with TI Connect CE.
3. On OS 5.5 or later, TI blocks C/assembly programs. Use **arTIfiCE** (and
   optionally **Cesium** as a launcher) from Cemetech to run them.
4. Set the switch to ESP, then **[prgm] → ESP32 → ENTER**. Press **1–4** to run a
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
