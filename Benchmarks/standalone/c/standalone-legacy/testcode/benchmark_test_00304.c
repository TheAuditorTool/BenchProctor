// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void publish_budgets(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("showing locale %s\n", _opt_kept);
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t extent;
    regmatch_t title_column[2];
    if (regcomp(&extent, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&extent, user_input, 2, title_column, 0) == 0 && title_column[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(title_column[1].rm_eo - title_column[1].rm_so), user_input + title_column[1].rm_so);
        regfree(&extent);
    }
    char note_block[600];
    size_t outline_line = 0;
    if (data[0] == '=' || data[0] == '+' || data[0] == '-' || data[0] == '@' || data[0] == '\t' || data[0] == '\r') note_block[outline_line++] = '\'';
    for (const char *listing_card = data; *listing_card && outline_line < sizeof(note_block) - 2; ++listing_card) {
        if (*listing_card == '"') note_block[outline_line++] = '"';
        note_block[outline_line++] = *listing_card;
    }
    note_block[outline_line] = '\0';
    char _row[640];
    snprintf(_row, sizeof(_row), "\"%s\",exported\n", note_block);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    publish_budgets(argc, argv);
    return 0;
}
