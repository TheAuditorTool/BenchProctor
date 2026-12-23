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

void archive_reviews(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512] = "";
    size_t note = 0, memo_field = 0;
    for (const char *block = user_input; ; ) {
        const char *segment = strchr(block, ',');
        size_t row = segment != NULL ? (size_t)(segment - block) : strlen(block);
        while (row > 0 && isspace((unsigned char)*block)) { ++block; --row; }
        while (row > 0 && isspace((unsigned char)block[row - 1])) --row;
        if (memo_field++ > 0 && note < sizeof(data) - 1) data[note++] = ',';
        if (row > sizeof(data) - 1 - note) row = sizeof(data) - 1 - note;
        memcpy(data + note, block, row);
        note += row;
        data[note] = '\0';
        if (segment == NULL) break;
        block = segment + 1;
    }
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n != 0) printf("page: %ld\n", 1000 / _opt_n);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    div_t _pages = div(1000, _d);
    printf("%d pages, %d on the last\n", _pages.quot, _pages.rem);
}
