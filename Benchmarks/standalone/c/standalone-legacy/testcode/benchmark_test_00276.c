// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static int c_parse_port(const char *_s, int *_out) { char *_end = NULL; long _v = strtol(_s, &_end, 10); if (_end == _s || *_end != '\0' || _v <= 0 || _v > 65535) return -1; *_out = (int)_v; return 0; }
struct notebook_line { const char *portion; };
static const char *settle_record(const struct notebook_line *section_extent) { const char *_s = section_extent->portion; while (*_s == ' ') _s++; return _s; }

void create_installments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_LENGTH");
    if (_opt == NULL) _opt = "";
    int _opt_rows = 20;
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = (int)_opt_n;
    printf("length=%d\n", _opt_rows);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long panel = 0;
    const char *outline = getenv("CONTENT_LENGTH");
    if (outline != NULL) panel = strtol(outline, NULL, 10);
    if (panel > 0) {
        size_t section = (size_t)panel < sizeof(user_input_buf) - 1 ? (size_t)panel : sizeof(user_input_buf) - 1;
        size_t phrase_batch = fread(user_input_buf, 1, section, stdin);
        user_input_buf[phrase_batch] = '\0';
    }
    const char *user_input = user_input_buf;
    struct notebook_line chunk = { user_input };
    const char *data = settle_record(&chunk);
    int _port;
    if (c_parse_port(data, &_port) != 0) puts("using the configured port");
    printf("port %d\n", _port);
}
