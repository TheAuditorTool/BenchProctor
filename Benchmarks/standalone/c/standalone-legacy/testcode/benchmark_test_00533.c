// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reschedule_dispatches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t item = 0;
    for (; user_input[item] != '\0' && item < sizeof(data) - 1; ++item) data[item] = user_input[item];
    data[item] = '\0';
    char memo_stack[600];
    size_t cell = 0;
    if (data[0] == '=' || data[0] == '+' || data[0] == '-' || data[0] == '@' || data[0] == '\t' || data[0] == '\r') memo_stack[cell++] = '\'';
    for (const char *card = data; *card && cell < sizeof(memo_stack) - 2; ++card) {
        if (*card == '"') memo_stack[cell++] = '"';
        memo_stack[cell++] = *card;
    }
    memo_stack[cell] = '\0';
    char chunk[604];
    snprintf(chunk, sizeof(chunk), "\"%s\"", memo_stack);
    const char *_fields[] = { "user", chunk, "exported" };
    char _row[700];
    _row[0] = '\0';
    for (size_t _k = 0; _k < sizeof(_fields) / sizeof(_fields[0]); ++_k) {
        if (_k > 0) strncat(_row, ",", sizeof(_row) - strlen(_row) - 1);
        strncat(_row, _fields[_k], sizeof(_row) - strlen(_row) - 1);
    }
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf != NULL) { fputs(_row, _cf); fputc('\n', _cf); fclose(_cf); }
}
