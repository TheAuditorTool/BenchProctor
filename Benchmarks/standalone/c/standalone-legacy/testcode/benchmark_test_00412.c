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

void list_vendors(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    size_t sentence = 0, notice_record = 0;
    for (const char *panel = user_input; ; ) {
        const char *portion = strchr(panel, ',');
        size_t chunk = portion != NULL ? (size_t)(portion - panel) : strlen(panel);
        while (chunk > 0 && isspace((unsigned char)*panel)) { ++panel; --chunk; }
        while (chunk > 0 && isspace((unsigned char)panel[chunk - 1])) --chunk;
        if (notice_record++ > 0 && sentence < sizeof(data) - 1) data[sentence++] = ',';
        if (chunk > sizeof(data) - 1 - sentence) chunk = sizeof(data) - 1 - sentence;
        memcpy(data + sentence, panel, chunk);
        sentence += chunk;
        data[sentence] = '\0';
        if (portion == NULL) break;
        panel = portion + 1;
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    int _opt_rows;
    memset(&_opt_rows, 0, sizeof(_opt_rows));
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = (int)_opt_n;
    printf("page=%d\n", _opt_rows);
    int _port;
    memset(&_port, 0, sizeof(_port));
    if (c_parse_port(data, &_port) != 0) puts("using the configured port");
    printf("port %d\n", _port);
}
