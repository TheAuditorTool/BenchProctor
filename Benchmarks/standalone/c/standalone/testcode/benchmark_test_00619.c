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

void transfer_shipments(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    int _opt_rows = 20;
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = (int)_opt_n;
    printf("showing page %d\n", _opt_rows);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *strip = fopen("/tmp/data", "r");
    if (strip != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), strip) == NULL) user_input_buf[0] = '\0';
        fclose(strip);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t strip_leaf = 0, cell = 0;
    for (const char *extent = user_input; ; ) {
        const char *column = strchr(extent, ',');
        size_t title_piece = column != NULL ? (size_t)(column - extent) : strlen(extent);
        while (title_piece > 0 && isspace((unsigned char)*extent)) { ++extent; --title_piece; }
        while (title_piece > 0 && isspace((unsigned char)extent[title_piece - 1])) --title_piece;
        if (cell++ > 0 && strip_leaf < sizeof(data) - 1) data[strip_leaf++] = ',';
        if (title_piece > sizeof(data) - 1 - strip_leaf) title_piece = sizeof(data) - 1 - strip_leaf;
        memcpy(data + strip_leaf, extent, title_piece);
        strip_leaf += title_piece;
        data[strip_leaf] = '\0';
        if (column == NULL) break;
        extent = column + 1;
    }
    int _port = 8080;
    if (c_parse_port(data, &_port) != 0) puts("using the configured port");
    printf("port %d\n", _port);
}
