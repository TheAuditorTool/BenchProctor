// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void confirm_workorders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char row[600];
    size_t segment_tile = 0;
    if (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r') row[segment_tile++] = '\'';
    for (const char *extent = _opt; *extent && segment_tile < sizeof(row) - 2; ++extent) {
        if (*extent == '"') row[segment_tile++] = '"';
        row[segment_tile++] = *extent;
    }
    row[segment_tile] = '\0';
    printf("operator,\"%s\"\n", row);
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t content = 0;
    for (; user_input[content] != '\0' && content < sizeof(data) - 1; ++content) data[content] = user_input[content];
    data[content] = '\0';
    regex_t portion_batch;
    const char *tile_sheet = "public";
    if (regcomp(&portion_batch, "^(public|internal|confidential|restricted)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&portion_batch, data, 0, NULL, 0) == 0) tile_sheet = data;
        regfree(&portion_batch);
    }
    const char *_fields[] = { "user", tile_sheet, "exported" };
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
    confirm_workorders(argc, argv);
    return 0;
}
