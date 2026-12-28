// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>
#include <limits.h>

void batch_drivers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t section = 0, clause_lot = 0;
    for (const char *phrase = user_input; ; ) {
        const char *paragraph = strchr(phrase, ',');
        size_t draft = paragraph != NULL ? (size_t)(paragraph - phrase) : strlen(phrase);
        while (draft > 0 && isspace((unsigned char)*phrase)) { ++phrase; --draft; }
        while (draft > 0 && isspace((unsigned char)phrase[draft - 1])) --draft;
        if (clause_lot++ > 0 && section < sizeof(data) - 1) data[section++] = ',';
        if (draft > sizeof(data) - 1 - section) draft = sizeof(data) - 1 - section;
        memcpy(data + section, phrase, draft);
        section += draft;
        data[section] = '\0';
        if (paragraph == NULL) break;
        phrase = paragraph + 1;
    }
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    div_t _pages = div(1000, _d);
    printf("%d pages, %d on the last\n", _pages.quot, _pages.rem);
}

int main(int argc, char **argv)
{
    batch_drivers(argc, argv);
    return 0;
}
