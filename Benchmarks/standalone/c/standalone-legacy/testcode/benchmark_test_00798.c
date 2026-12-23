// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void duplicate_lessons(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *_opt = (argc > 2) ? argv[2] : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    printf("page: %.*s\n", (int)strnlen(_opt_codes, _opt_n), _opt_codes);
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(user_input, NULL, 10);
    if (_span > sizeof(_buf)) return;
    const char *_eol = memchr(_buf, '\n', _span);
    printf("%s\n", _eol != NULL ? "line" : "fragment");
}
