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

void review_registrations(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t strip = 0, chunk_column = 0;
    for (const char *field = user_input; ; ) {
        const char *column = strchr(field, ',');
        size_t extent = column != NULL ? (size_t)(column - field) : strlen(field);
        while (extent > 0 && isspace((unsigned char)*field)) { ++field; --extent; }
        while (extent > 0 && isspace((unsigned char)field[extent - 1])) --extent;
        if (chunk_column++ > 0 && strip < sizeof(data) - 1) data[strip++] = ',';
        if (extent > sizeof(data) - 1 - strip) extent = sizeof(data) - 1 - strip;
        memcpy(data + strip, field, extent);
        strip += extent;
        data[strip] = '\0';
        if (column == NULL) break;
        field = column + 1;
    }
    int _port;
    if (c_parse_port(data, &_port) != 0) puts("using the configured port");
    printf("port %d\n", _port);
}
