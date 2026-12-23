// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static int c_parse_port(const char *_s, int *_out) { char *_end = NULL; long _v = strtol(_s, &_end, 10); if (_end == _s || *_end != '\0' || _v <= 0 || _v > 65535) return -1; *_out = (int)_v; return 0; }

void show_vouchers(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t field = 0, extent_tile = 0;
    for (const char *extent = user_input; ; ) {
        const char *slot = strchr(extent, ',');
        size_t title = slot != NULL ? (size_t)(slot - extent) : strlen(extent);
        while (title > 0 && isspace((unsigned char)*extent)) { ++extent; --title; }
        while (title > 0 && isspace((unsigned char)extent[title - 1])) --title;
        if (extent_tile++ > 0 && field < sizeof(data) - 1) data[field++] = ',';
        if (title > sizeof(data) - 1 - field) title = sizeof(data) - 1 - field;
        memcpy(data + field, extent, title);
        field += title;
        data[field] = '\0';
        if (slot == NULL) break;
        extent = slot + 1;
    }
    int _port;
    int heading_tile = c_parse_port(data, &_port) == 0;
    if (!heading_tile) puts("using the configured port");
    else printf("port %d\n", _port);
}
