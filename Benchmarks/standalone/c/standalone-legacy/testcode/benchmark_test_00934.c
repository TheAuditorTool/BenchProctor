// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void finalize_bids(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char card[256];
    card[0] = '\0';
    long fragment_card = 0;
    const char *segment = getenv("CONTENT_LENGTH");
    if (segment != NULL) fragment_card = strtol(segment, NULL, 10);
    if (fragment_card > 0) {
        size_t cell = (size_t)fragment_card < sizeof(card) - 1 ? (size_t)fragment_card : sizeof(card) - 1;
        size_t column = fread(card, 1, cell, stdin);
        card[column] = '\0';
    }
    const char *user_input = card;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *sheet_tile = data; *sheet_tile; ++sheet_tile) if (*sheet_tile == '\t') *sheet_tile = ' ';
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("locale: %s\n", _opt_kept);
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", data, (long)time(NULL));
        fclose(_exp);
    }
}
