// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void tally_receipts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    printf("%s", _opt);
    printf("\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t column = strlen(data);
    while (column > 0 && (data[column - 1] == ' ' || data[column - 1] == '\t')) data[--column] = '\0';
    char clause_part[512];
    size_t segment = 0;
    for (const char *block = data; *block != '\0' && segment + 2 < sizeof(clause_part); ++block) { if (*block == '%') clause_part[segment++] = '%'; clause_part[segment++] = *block; }
    clause_part[segment] = '\0';
    printf(clause_part);
    printf("\n");
}
