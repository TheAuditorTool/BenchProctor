// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static int c_parse_port(const char *_s, int *_out) { char *_end = NULL; long _v = strtol(_s, &_end, 10); if (_end == _s || *_end != '\0' || _v <= 0 || _v > 65535) return -1; *_out = (int)_v; return 0; }
struct c_payload { const char *value; };

void show_customers(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long _clen = 0;
    const char *_cl = getenv("CONTENT_LENGTH");
    if (_cl != NULL) _clen = strtol(_cl, NULL, 10);
    if (_clen > 0) {
        size_t _rn = (size_t)_clen < sizeof(user_input_buf) - 1 ? (size_t)_clen : sizeof(user_input_buf) - 1;
        size_t _got = fread(user_input_buf, 1, _rn, stdin);
        user_input_buf[_got] = '\0';
    }
    const char *user_input = user_input_buf;
    struct c_payload _pd;
    _pd.value = user_input;
    const char *data = _pd.value;
    int _port;
    if (c_parse_port(data, &_port) != 0) puts("using the configured port");
    printf("port %d\n", _port);
}
