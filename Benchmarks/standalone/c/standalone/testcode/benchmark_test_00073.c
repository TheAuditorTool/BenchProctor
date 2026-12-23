// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void duplicate_appointments(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    char _opt_fmt[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 2 < sizeof(_opt_fmt); ++_opt_c) { if (*_opt_c == '%') _opt_fmt[_opt_w++] = '%'; _opt_fmt[_opt_w++] = *_opt_c; }
    _opt_fmt[_opt_w] = '\0';
    printf(_opt_fmt);
    printf("\n");
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t listing;
    regmatch_t column_piece[2];
    if (regcomp(&listing, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&listing, user_input, 2, column_piece, 0) == 0 && column_piece[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(column_piece[1].rm_eo - column_piece[1].rm_so), user_input + column_piece[1].rm_so);
        regfree(&listing);
    }
    static const char *const sheet[] = { "Notice: %s", "Hinweis: %s" };
    const char *extent = getenv("APP_LOCALE");
    const char *phrase = sheet[extent != NULL && strncmp(extent, "de", 2) == 0];
    printf(phrase, data);
    printf("\n");
}
