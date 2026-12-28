// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void split_packages(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char extent[600];
    size_t chunk_extent = 0;
    if (_opt[0] == '=' || _opt[0] == '+' || _opt[0] == '-' || _opt[0] == '@' || _opt[0] == '\t' || _opt[0] == '\r') extent[chunk_extent++] = '\'';
    for (const char *note = _opt; *note && chunk_extent < sizeof(extent) - 2; ++note) {
        if (*note == '"') extent[chunk_extent++] = '"';
        extent[chunk_extent++] = *note;
    }
    extent[chunk_extent] = '\0';
    printf("operator,\"%s\"\n", extent);
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t listing = 0;
    for (; user_input[listing] != '\0' && listing < sizeof(data) - 1; ++listing) data[listing] = user_input[listing];
    data[listing] = '\0';
    const char *_fields[] = { "user", data, "exported" };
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
    split_packages(argc, argv);
    return 0;
}
