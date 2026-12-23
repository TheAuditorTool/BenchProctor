// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void cancel_payments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *cell = fmemopen(data, sizeof(data) - 1, "w");
    if (cell != NULL) { fputs(user_input, cell); fclose(cell); }
    char sentence_stack[600];
    size_t chunk = 0;
    if (data[0] == '=' || data[0] == '+' || data[0] == '-' || data[0] == '@' || data[0] == '\t' || data[0] == '\r') sentence_stack[chunk++] = '\'';
    for (const char *segment = data; *segment && chunk < sizeof(sentence_stack) - 2; ++segment) {
        if (*segment == '"') sentence_stack[chunk++] = '"';
        sentence_stack[chunk++] = *segment;
    }
    sentence_stack[chunk] = '\0';
    char item[604];
    snprintf(item, sizeof(item), "\"%s\"", sentence_stack);
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", item, (long)time(NULL));
        fclose(_exp);
    }
}
