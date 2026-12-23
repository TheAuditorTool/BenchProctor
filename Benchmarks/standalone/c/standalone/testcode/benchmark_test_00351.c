// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void resume_jobs(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *field = data; *field; ++field) if (*field == '\t') *field = ' ';
    char content_field[600];
    size_t panel = 0;
    if (data[0] == '=' || data[0] == '+' || data[0] == '-' || data[0] == '@' || data[0] == '\t' || data[0] == '\r') content_field[panel++] = '\'';
    for (const char *strip = data; *strip && panel < sizeof(content_field) - 2; ++strip) {
        if (*strip == '"') content_field[panel++] = '"';
        content_field[panel++] = *strip;
    }
    content_field[panel] = '\0';
    char outline[604];
    snprintf(outline, sizeof(outline), "\"%s\"", content_field);
    const char *_fields[] = { "user", outline, "exported" };
    char _row[700];
    _row[0] = '\0';
    for (size_t _k = 0; _k < sizeof(_fields) / sizeof(_fields[0]); ++_k) {
        if (_k > 0) strncat(_row, ",", sizeof(_row) - strlen(_row) - 1);
        strncat(_row, _fields[_k], sizeof(_row) - strlen(_row) - 1);
    }
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf != NULL) { fputs(_row, _cf); fputc('\n', _cf); fclose(_cf); }
}
