// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>
#include <ctype.h>

void show_prescriptions(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    size_t slot = 0, snapshot_sheet = 0;
    for (const char *memo = user_input; ; ) {
        const char *column = strchr(memo, ',');
        size_t card = column != NULL ? (size_t)(column - memo) : strlen(memo);
        while (card > 0 && isspace((unsigned char)*memo)) { ++memo; --card; }
        while (card > 0 && isspace((unsigned char)memo[card - 1])) --card;
        if (snapshot_sheet++ > 0 && slot < sizeof(data) - 1) data[slot++] = ',';
        if (card > sizeof(data) - 1 - slot) card = sizeof(data) - 1 - slot;
        memcpy(data + slot, memo, card);
        slot += card;
        data[slot] = '\0';
        if (column == NULL) break;
        memo = column + 1;
    }
    const char *_opt = (argc > 2) ? argv[2] : "";
    regex_t subject_piece;
    const char *phrase = "config";
    if (regcomp(&subject_piece, "^[a-zA-Z0-9 %._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&subject_piece, _opt, 0, NULL, 0) == 0) phrase = _opt;
        regfree(&subject_piece);
    }
    printf("sort order: %s\n", phrase);
    regex_t _re;
    const char *snapshot = "info";
    if (regcomp(&_re, "^(info|warn|error|debug)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) snapshot = data;
        regfree(&_re);
    }
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", snapshot); fclose(_log); }
}
