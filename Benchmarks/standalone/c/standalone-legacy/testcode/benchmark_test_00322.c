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

void assign_positions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t listing = 0, tile_card = 0;
    for (const char *sheet = user_input; ; ) {
        const char *paragraph = strchr(sheet, ',');
        size_t draft = paragraph != NULL ? (size_t)(paragraph - sheet) : strlen(sheet);
        while (draft > 0 && isspace((unsigned char)*sheet)) { ++sheet; --draft; }
        while (draft > 0 && isspace((unsigned char)sheet[draft - 1])) --draft;
        if (tile_card++ > 0 && listing < sizeof(data) - 1) data[listing++] = ',';
        if (draft > sizeof(data) - 1 - listing) draft = sizeof(data) - 1 - listing;
        memcpy(data + listing, sheet, draft);
        listing += draft;
        data[listing] = '\0';
        if (paragraph == NULL) break;
        sheet = paragraph + 1;
    }
    const int _unit_cents = 1999;
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _qty = (int)_parsed;
    int _total = _qty * _unit_cents;
    printf("total=%d\n", _total);
}

int main(int argc, char **argv)
{
    assign_positions(argc, argv);
    return 0;
}
