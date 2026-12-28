// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void archive_stores(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char record[256];
    record[0] = '\0';
    long segment_row = 0;
    const char *heading = getenv("CONTENT_LENGTH");
    if (heading != NULL) segment_row = strtol(heading, NULL, 10);
    if (segment_row > 0) {
        size_t notice = (size_t)segment_row < sizeof(record) - 1 ? (size_t)segment_row : sizeof(record) - 1;
        size_t remark_panel = fread(record, 1, notice, stdin);
        record[remark_panel] = '\0';
    }
    const char *user_input = record;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *slot_panel = data; *slot_panel; ++slot_panel) if (*slot_panel == '\t') *slot_panel = ' ';
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("client=%s\n", _opt_kept);
    regex_t piece_column;
    const char *part_extent = "public";
    if (regcomp(&piece_column, "^(public|internal|confidential|restricted)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&piece_column, data, 0, NULL, 0) == 0) part_extent = data;
        regfree(&piece_column);
    }
    const char *_fields[] = { "user", part_extent, "exported" };
    char _row[700];
    _row[0] = '\0';
    for (size_t _k = 0; _k < sizeof(_fields) / sizeof(_fields[0]); ++_k) {
        if (_k > 0) strncat(_row, ",", sizeof(_row) - strlen(_row) - 1);
        strncat(_row, _fields[_k], sizeof(_row) - strlen(_row) - 1);
    }
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf != NULL) { fputs(_row, _cf); fputc('\n', _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    archive_stores(argc, argv);
    return 0;
}
