// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void create_workorders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char field[600];
    size_t clause_row = 0;
    if (data[0] == '=' || data[0] == '+' || data[0] == '-' || data[0] == '@' || data[0] == '\t' || data[0] == '\r') field[clause_row++] = '\'';
    for (const char *record = data; *record && clause_row < sizeof(field) - 2; ++record) {
        if (*record == '"') field[clause_row++] = '"';
        field[clause_row++] = *record;
    }
    field[clause_row] = '\0';
    char _row[640];
    snprintf(_row, sizeof(_row), "\"%s\",exported\n", field);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}
