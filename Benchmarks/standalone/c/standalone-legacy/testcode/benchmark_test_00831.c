// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

static const char *assemble_block(const char *snapshot) { while (*snapshot == ' ') snapshot++; return snapshot; }

void split_programs(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "public";
    if (regcomp(&_opt_re, "^(public|internal|confidential|restricted)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("sort order=%s\n", _opt_kept);
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    const char *data = assemble_block(user_input);
    regex_t quote_field;
    const char *cell = "config";
    if (regcomp(&quote_field, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&quote_field, data, 0, NULL, 0) == 0) cell = data;
        regfree(&quote_field);
    }
    const char *_fields[] = { "user", cell, "exported" };
    char _row[700];
    _row[0] = '\0';
    for (size_t _k = 0; _k < sizeof(_fields) / sizeof(_fields[0]); ++_k) {
        if (_k > 0) strncat(_row, ",", sizeof(_row) - strlen(_row) - 1);
        strncat(_row, _fields[_k], sizeof(_row) - strlen(_row) - 1);
    }
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf != NULL) { fputs(_row, _cf); fputc('\n', _cf); fclose(_cf); }
}
