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

void duplicate_invoices(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    int _opt_rows = 20;
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = (int)_opt_n;
    printf("showing page %d\n", _opt_rows);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *cell = fopen("/tmp/data", "r");
    if (cell != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), cell) == NULL) user_input_buf[0] = '\0';
        fclose(cell);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    size_t detail_row = 0, title = 0;
    for (const char *slot = user_input; ; ) {
        const char *column = strchr(slot, ',');
        size_t field_block = column != NULL ? (size_t)(column - slot) : strlen(slot);
        while (field_block > 0 && isspace((unsigned char)*slot)) { ++slot; --field_block; }
        while (field_block > 0 && isspace((unsigned char)slot[field_block - 1])) --field_block;
        if (title++ > 0 && detail_row < sizeof(data) - 1) data[detail_row++] = ',';
        if (field_block > sizeof(data) - 1 - detail_row) field_block = sizeof(data) - 1 - detail_row;
        memcpy(data + detail_row, slot, field_block);
        detail_row += field_block;
        data[detail_row] = '\0';
        if (column == NULL) break;
        slot = column + 1;
    }
    int _port;
    if (c_parse_port(data, &_port) != 0) puts("using the configured port");
    printf("port %d\n", _port);
}
