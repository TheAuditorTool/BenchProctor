// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void merge_allocations(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char chunk[600];
    size_t chunk_piece = 0;
    if (user_input[0] == '=' || user_input[0] == '+' || user_input[0] == '-' || user_input[0] == '@' || user_input[0] == '\t' || user_input[0] == '\r') chunk[chunk_piece++] = '\'';
    for (const char *card = user_input; *card && chunk_piece < sizeof(chunk) - 2; ++card) {
        if (*card == '"') chunk[chunk_piece++] = '"';
        chunk[chunk_piece++] = *card;
    }
    chunk[chunk_piece] = '\0';
    char cell[604];
    snprintf(cell, sizeof(cell), "\"%s\"", chunk);
    const char *_fields[] = { "user", cell, "exported" };
    char _row[700];
    _row[0] = '\0';
    for (size_t _k = 0; _k < sizeof(_fields) / sizeof(_fields[0]); ++_k) {
        if (_k > 0) strncat(_row, ",", sizeof(_row) - strlen(_row) - 1);
        strncat(_row, _fields[_k], sizeof(_row) - strlen(_row) - 1);
    }
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf != NULL) { fputs(_row, _cf); fputc('\n', _cf); fclose(_cf); }
}
