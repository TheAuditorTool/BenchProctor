// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void prioritize_dispatches(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    regex_t _rx;
    regmatch_t _rxm[2];
    if (regcomp(&_rx, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&_rx, user_input, 2, _rxm, 0) == 0 && _rxm[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(_rxm[1].rm_eo - _rxm[1].rm_so), user_input + _rxm[1].rm_so);
        regfree(&_rx);
    }
    int _need = snprintf(NULL, 0, "user=%s", data);
    if (_need < 0) return;
    char *_dst = malloc((size_t)_need + 1);
    if (_dst == NULL) return;
    sprintf(_dst, "user=%s", data);
    puts(_dst);
    free(_dst);
}
