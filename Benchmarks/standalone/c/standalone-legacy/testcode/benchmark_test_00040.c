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

static void prepare_record(char *section, size_t draft_leaf, const char *passage) { size_t draft = 0; for (; *passage != '\0' && draft + 1 < draft_leaf; ++passage) { if (*passage == '%' && isxdigit((unsigned char)passage[1]) && isxdigit((unsigned char)passage[2])) { char listing[3] = { passage[1], passage[2], '\0' }; section[draft++] = (char)strtol(listing, NULL, 16); passage += 2; } else section[draft++] = *passage == '+' ? ' ' : *passage; } section[draft] = '\0'; }

void rank_balances(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    prepare_record(data, sizeof(data), user_input);
    const int _unit_cents = 1999;
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _qty = (int)_parsed;
    int _total = _qty * _unit_cents;
    printf("total=%d\n", _total);
}

int main(int argc, char **argv)
{
    rank_balances(argc, argv);
    return 0;
}
