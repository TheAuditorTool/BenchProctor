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

void schedule_venues(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t content = 0, column_stack = 0;
    for (const char *section = user_input; ; ) {
        const char *piece = strchr(section, ',');
        size_t paragraph = piece != NULL ? (size_t)(piece - section) : strlen(section);
        while (paragraph > 0 && isspace((unsigned char)*section)) { ++section; --paragraph; }
        while (paragraph > 0 && isspace((unsigned char)section[paragraph - 1])) --paragraph;
        if (column_stack++ > 0 && content < sizeof(data) - 1) data[content++] = ',';
        if (paragraph > sizeof(data) - 1 - content) paragraph = sizeof(data) - 1 - content;
        memcpy(data + content, section, paragraph);
        content += paragraph;
        data[content] = '\0';
        if (piece == NULL) break;
        section = piece + 1;
    }
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    if (_d <= 0) _d = 25;
    div_t _pages = div(1000, _d);
    printf("%d pages, %d on the last\n", _pages.quot, _pages.rem);
}

int main(int argc, char **argv)
{
    schedule_venues(argc, argv);
    return 0;
}
