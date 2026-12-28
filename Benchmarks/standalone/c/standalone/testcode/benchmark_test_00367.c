// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void reconcile_kits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t draft = 0, entry_line = 0;
    for (const char *item = user_input; ; ) {
        const char *summary = strchr(item, ',');
        size_t part = summary != NULL ? (size_t)(summary - item) : strlen(item);
        while (part > 0 && isspace((unsigned char)*item)) { ++item; --part; }
        while (part > 0 && isspace((unsigned char)item[part - 1])) --part;
        if (entry_line++ > 0 && draft < sizeof(data) - 1) data[draft++] = ',';
        if (part > sizeof(data) - 1 - draft) part = sizeof(data) - 1 - draft;
        memcpy(data + draft, item, part);
        draft += part;
        data[draft] = '\0';
        if (summary == NULL) break;
        item = summary + 1;
    }
    srand((unsigned)time(NULL));
    int _token = rand();
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %llu\n", (unsigned long long)_token);
}

int main(int argc, char **argv)
{
    reconcile_kits(argc, argv);
    return 0;
}
