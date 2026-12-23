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

void duplicate_suppliers(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    size_t sentence = 0, chunk_record = 0;
    for (const char *element = user_input; ; ) {
        const char *chunk = strchr(element, ',');
        size_t panel = chunk != NULL ? (size_t)(chunk - element) : strlen(element);
        while (panel > 0 && isspace((unsigned char)*element)) { ++element; --panel; }
        while (panel > 0 && isspace((unsigned char)element[panel - 1])) --panel;
        if (chunk_record++ > 0 && sentence < sizeof(data) - 1) data[sentence++] = ',';
        if (panel > sizeof(data) - 1 - sentence) panel = sizeof(data) - 1 - sentence;
        memcpy(data + sentence, element, panel);
        sentence += panel;
        data[sentence] = '\0';
        if (chunk == NULL) break;
        element = chunk + 1;
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    int _opt_rows;
    memset(&_opt_rows, 0, sizeof(_opt_rows));
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = (int)_opt_n;
    printf("page=%d\n", _opt_rows);
    int _port;
    if (c_parse_port(data, &_port) != 0) puts("using the configured port");
    printf("port %d\n", _port);
}
