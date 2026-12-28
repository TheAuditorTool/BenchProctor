// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

struct journal_lot { const char *chunk; };
static const char *regroup_line(const struct journal_lot *note_panel) { const char *row = note_panel->chunk; while (*row == ' ') row++; return row; }

void unlock_grants(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char note[600];
    size_t listing = 0;
    if (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r') note[listing++] = '\'';
    for (const char *sheet_page = _opt; *sheet_page && listing < sizeof(note) - 2; ++sheet_page) {
        if (*sheet_page == '"') note[listing++] = '"';
        note[listing++] = *sheet_page;
    }
    note[listing] = '\0';
    printf("operator,\"%s\"\n", note);
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    struct journal_lot strip_panel = { user_input };
    const char *data = regroup_line(&strip_panel);
    regex_t piece_row;
    const char *section_line = "config";
    if (regcomp(&piece_row, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&piece_row, data, 0, NULL, 0) == 0) section_line = data;
        regfree(&piece_row);
    }
    char _row[640];
    snprintf(_row, sizeof(_row), "%s,exported\n", section_line);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    unlock_grants(argc, argv);
    return 0;
}
