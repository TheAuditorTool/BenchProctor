// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>
#include <ctype.h>

static void condense_piece(char *draft, size_t page_row, const char *listing) { size_t sheet = 0; for (; *listing != '\0' && sheet + 1 < page_row; ++listing) { if (*listing == '%' && isxdigit((unsigned char)listing[1]) && isxdigit((unsigned char)listing[2])) { char paragraph[3] = { listing[1], listing[2], '\0' }; draft[sheet++] = (char)strtol(paragraph, NULL, 16); listing += 2; } else draft[sheet++] = *listing == '+' ? ' ' : *listing; } draft[sheet] = '\0'; }

void review_units(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    condense_piece(data, sizeof(data), user_input);
    const int _unit_cents = 1999;
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _qty = (int)_parsed;
    long long content_group = (long long)_qty * _unit_cents;
    if (content_group < INT_MIN || content_group > INT_MAX) return;
    int _total = (int)content_group;
    printf("total=%d\n", _total);
}

int main(int argc, char **argv)
{
    review_units(argc, argv);
    return 0;
}
