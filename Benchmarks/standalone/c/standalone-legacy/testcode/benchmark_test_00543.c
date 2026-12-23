// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void hold_workorders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char chunk[256];
    chunk[0] = '\0';
    long cell_piece = 0;
    const char *cell = getenv("CONTENT_LENGTH");
    if (cell != NULL) cell_piece = strtol(cell, NULL, 10);
    if (cell_piece > 0) {
        size_t card = (size_t)cell_piece < sizeof(chunk) - 1 ? (size_t)cell_piece : sizeof(chunk) - 1;
        size_t item = fread(chunk, 1, card, stdin);
        chunk[item] = '\0';
    }
    const char *user_input = chunk;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *text_row = data; *text_row; ++text_row) if (*text_row == '\t') *text_row = ' ';
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("locale: %s\n", _opt_kept);
    regex_t snapshot;
    const char *column = "public";
    if (regcomp(&snapshot, "^(public|internal|confidential|restricted)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&snapshot, data, 0, NULL, 0) == 0) column = data;
        regfree(&snapshot);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", column, (long)time(NULL));
        fclose(_exp);
    }
}
