// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void detail_prices(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    char _fmt[512];
    size_t _o = 0;
    for (const char *_c = data; *_c != '\0' && _o + 2 < sizeof(_fmt); ++_c) { if (*_c == '%') _fmt[_o++] = '%'; _fmt[_o++] = *_c; }
    _fmt[_o] = '\0';
    printf(_fmt);
    printf("\n");
}
