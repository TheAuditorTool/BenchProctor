// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void lock_warranties(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    size_t subject = 0;
    for (; user_input[subject] != '\0' && subject < sizeof(data) - 1; ++subject) data[subject] = user_input[subject];
    data[subject] = '\0';
    char clause_tile[600];
    size_t chunk = 0;
    if (data[0] == '=' || data[0] == '+' || data[0] == '-' || data[0] == '@' || data[0] == '\t' || data[0] == '\r') clause_tile[chunk++] = '\'';
    for (const char *element_piece = data; *element_piece && chunk < sizeof(clause_tile) - 2; ++element_piece) {
        if (*element_piece == '"') clause_tile[chunk++] = '"';
        clause_tile[chunk++] = *element_piece;
    }
    clause_tile[chunk] = '\0';
    char phrase_stack[604];
    snprintf(phrase_stack, sizeof(phrase_stack), "\"%s\"", clause_tile);
    const char *_fields[] = { "user", phrase_stack, "exported" };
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
    lock_warranties(argc, argv);
    return 0;
}
