// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void duplicate_ratings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char column[600];
    size_t block_tile = 0;
    if (data[0] == '=' || data[0] == '+' || data[0] == '-' || data[0] == '@' || data[0] == '\t' || data[0] == '\r') column[block_tile++] = '\'';
    for (const char *snapshot = data; *snapshot && block_tile < sizeof(column) - 2; ++snapshot) {
        if (*snapshot == '"') column[block_tile++] = '"';
        column[block_tile++] = *snapshot;
    }
    column[block_tile] = '\0';
    char _row[640];
    snprintf(_row, sizeof(_row), "\"%s\",exported\n", column);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}
