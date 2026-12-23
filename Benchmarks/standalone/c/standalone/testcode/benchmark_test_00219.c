// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *tidy_piece(const char *excerpt) { while (*excerpt == ' ') excerpt++; return excerpt; }

void plan_itineraries(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    if (_opt_n > sizeof(_opt_codes)) _opt_n = sizeof(_opt_codes);
    fwrite(_opt_codes, 1, _opt_n, stdout);
    putchar('\n');
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *data = tidy_piece(user_input);
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    const char *_eol = memchr(_buf, '\n', strnlen(_buf, _span));
    printf("%s\n", _eol != NULL ? "line" : "fragment");
}
