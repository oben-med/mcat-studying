/*
 * ESP32 launcher for the TI-84 Plus CE.
 *
 * Run it from [prgm] (or Cesium). Starting USB host mode makes the calc
 * put 5 V on VBUS, which switches the ESP32-S3 on. The ESP32 shows up as a
 * USB CDC serial device; we send one-line commands and print the reply.
 * Quitting calls usb_Cleanup(), VBUS drops, and the ESP32 powers off.
 *
 * Protocol (text, '\n' terminated):
 *   calc -> esp : "PING" | "INFO" | "SCAN" | "RUN" | "OTA"
 *   esp -> calc : any number of lines, then a line with a single "."
 */

#include <srldrvce.h>
#include <keypadc.h>
#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>
#include <ti/getcsc.h>
#include <ti/screen.h>

#define COLS        26      /* home screen width in characters  */
#define BODY_ROWS   8       /* rows 1..8 hold the reply         */
#define MAX_LINES   40
#define CONNECT_MS  8000    /* ESP32 boot + USB enumeration     */
#define REPLY_MS    15000   /* Wi-Fi scan can take a few seconds */

static srl_device_t srl;
static bool srl_ready = false;
static uint8_t srl_buf[512];

static char lines[MAX_LINES][COLS + 1];
static uint8_t line_count = 0;
static uint8_t scroll = 0;

/* ---------- USB ---------- */

static usb_error_t handle_usb_event(usb_event_t event, void *event_data,
                                    usb_callback_data_t *data) {
    usb_error_t err = srl_UsbEventCallback(event, event_data, data);
    if (err != USB_SUCCESS) return err;

    bool host = !(usb_GetRole() & USB_ROLE_DEVICE);

    if (event == USB_DEVICE_CONNECTED_EVENT && host) {
        usb_ResetDevice(event_data);
    }
    if (event == USB_DEVICE_ENABLED_EVENT && host && !srl_ready) {
        if (srl_Open(&srl, event_data, srl_buf, sizeof srl_buf,
                     SRL_INTERFACE_ANY, 115200) == SRL_SUCCESS) {
            srl_ready = true;
        }
    }
    if (event == USB_DEVICE_DISCONNECTED_EVENT && srl_ready &&
        event_data == srl.dev) {
        srl_Close(&srl);
        srl_ready = false;
    }
    return USB_SUCCESS;
}

static uint32_t ms_since(uint32_t start) {
    return (usb_GetCycleCounter() - start) / 48000;
}

/* ---------- Screen ---------- */

static void put_row(uint8_t row, const char *text) {
    /* The last cell of the last row would scroll the screen: stop short. */
    uint8_t width = row == 9 ? COLS - 1 : COLS;
    char pad[COLS + 1];
    size_t n = strlen(text);
    if (n > width) n = width;
    memcpy(pad, text, n);
    memset(pad + n, ' ', width - n);
    pad[width] = '\0';
    os_SetCursorPos(row, 0);
    os_PutStrFull(pad);
}

static void draw(const char *title, const char *footer) {
    put_row(0, title);
    for (uint8_t r = 0; r < BODY_ROWS; r++) {
        uint8_t i = scroll + r;
        put_row(1 + r, i < line_count ? lines[i] : "");
    }
    put_row(9, footer);
}

static void clear_lines(void) {
    line_count = 0;
    scroll = 0;
}

static void add_line(const char *text) {
    if (line_count >= MAX_LINES) return;
    strncpy(lines[line_count], text, COLS);
    lines[line_count][COLS] = '\0';
    line_count++;
}

static const char *MENU_FOOTER = "Press 1-5   CLEAR:Quit";
static const char *REPLY_FOOTER = "UP/DOWN:Scroll CLEAR:Back";
static const char *cur_title = "";

static void show_menu(void) {
    clear_lines();
    add_line("1: Ping");
    add_line("2: Device info");
    add_line("3: Wi-Fi scan");
    add_line("4: Run custom task");
    add_line("5: Wi-Fi update");
    draw("ESP32-S3   [connected]", MENU_FOOTER);
}

/* ---------- Commands ---------- */

/* Send one command and collect reply lines until "." or timeout. */
static bool run_command(const char *cmd, const char *title) {
    char line[COLS + 1];
    uint8_t len = 0;
    char in[64];

    clear_lines();
    draw(title, "Working...");

    srl_Write(&srl, cmd, strlen(cmd));
    srl_Write(&srl, "\n", 1);

    uint32_t start = usb_GetCycleCounter();
    while (ms_since(start) < REPLY_MS) {
        usb_HandleEvents();
        if (!srl_ready) {
            add_line("ESP32 disconnected.");
            return false;
        }
        int got = srl_Read(&srl, in, sizeof in);
        if (got < 0) {
            add_line("Serial read error.");
            return false;
        }
        for (int i = 0; i < got; i++) {
            char c = in[i];
            if (c == '\r') continue;
            if (c == '\n') {
                line[len] = '\0';
                if (strcmp(line, ".") == 0) return true;
                add_line(line);
                len = 0;
                start = usb_GetCycleCounter(); /* still talking: reset */
            } else if (len < COLS) {
                line[len++] = c;
            }
        }
    }
    add_line("No reply (timeout).");
    return false;
}

/* ---------- Main ---------- */

static bool pressed(kb_lkey_t key, bool *was_down) {
    bool down = kb_IsDown(key);
    bool edge = down && !*was_down;
    *was_down = down;
    return edge;
}

int main(void) {
    os_ClrHome();
    put_row(0, "ESP32-S3 launcher");
    put_row(2, "Powering ESP32...");

    if (usb_Init(handle_usb_event, NULL, srl_GetCDCStandardDescriptors(),
                 USB_DEFAULT_INIT_FLAGS) != USB_SUCCESS) {
        usb_Cleanup();
        put_row(2, "USB init failed.");
        put_row(9, "Press any key");
        while (!os_GetCSC());
        os_ClrHome();
        return 1;
    }

    /* Wait for the ESP32 to boot and enumerate. */
    uint32_t start = usb_GetCycleCounter();
    while (!srl_ready && ms_since(start) < CONNECT_MS) {
        usb_HandleEvents();
        kb_Scan();
        if (kb_IsDown(kb_KeyClear)) break;
    }

    if (!srl_ready) {
        usb_Cleanup();
        put_row(2, "ESP32 not found.");
        put_row(3, "Check the USB switch,");
        put_row(4, "unplug any cable, and");
        put_row(5, "check the ESP firmware.");
        put_row(9, "Press any key");
        while (!os_GetCSC());
        os_ClrHome();
        return 1;
    }

    show_menu();

    bool k1 = false, k2 = false, k3 = false, k4 = false, k5 = false;
    bool kup = false, kdn = false, kent = false;
    bool in_reply = false;

    for (;;) {
        usb_HandleEvents();
        kb_Scan();
        if (kb_IsDown(kb_KeyClear)) {
            if (!in_reply) break;
            while (kb_IsDown(kb_KeyClear)) kb_Scan();
            in_reply = false;
            show_menu();
            continue;
        }
        if (!srl_ready) {
            clear_lines();
            add_line("ESP32 disconnected.");
            draw("ESP32-S3", "CLEAR:Quit");
            while (!kb_IsDown(kb_KeyClear)) kb_Scan();
            break;
        }

        const char *cmd = NULL, *title = NULL;
        if (pressed(kb_Key1, &k1)) { cmd = "PING"; title = "Ping"; }
        if (pressed(kb_Key2, &k2)) { cmd = "INFO"; title = "Device info"; }
        if (pressed(kb_Key3, &k3)) { cmd = "SCAN"; title = "Wi-Fi scan"; }
        if (pressed(kb_Key4, &k4)) { cmd = "RUN";  title = "Custom task"; }
        if (pressed(kb_Key5, &k5)) { cmd = "OTA";  title = "Wi-Fi update"; }

        if (cmd && !in_reply) {
            run_command(cmd, title);
            in_reply = true;
            cur_title = title;
            draw(cur_title, REPLY_FOOTER);
        }

        bool up = pressed(kb_KeyUp, &kup);
        bool down = pressed(kb_KeyDown, &kdn);
        pressed(kb_KeyEnter, &kent);
        if (in_reply && up && scroll > 0) {
            scroll--;
            draw(cur_title, REPLY_FOOTER);
        }
        if (in_reply && down && scroll + BODY_ROWS < line_count) {
            scroll++;
            draw(cur_title, REPLY_FOOTER);
        }
    }

    usb_Cleanup();   /* VBUS off -> ESP32 off */
    os_ClrHome();
    return 0;
}
