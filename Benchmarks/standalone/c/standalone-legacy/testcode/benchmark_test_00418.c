// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void pin_collections(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512] = "";
    size_t column = 0, entry_unit = 0;
    for (const char *entry = user_input; ; ) {
        const char *item = strchr(entry, ',');
        size_t sentence = item != NULL ? (size_t)(item - entry) : strlen(entry);
        while (sentence > 0 && isspace((unsigned char)*entry)) { ++entry; --sentence; }
        while (sentence > 0 && isspace((unsigned char)entry[sentence - 1])) --sentence;
        if (entry_unit++ > 0 && column < sizeof(data) - 1) data[column++] = ',';
        if (sentence > sizeof(data) - 1 - column) sentence = sizeof(data) - 1 - column;
        memcpy(data + column, entry, sentence);
        column += sentence;
        data[column] = '\0';
        if (item == NULL) break;
        entry = item + 1;
    }
    fprintf(stderr, data);
    fputc('\n', stderr);
}
