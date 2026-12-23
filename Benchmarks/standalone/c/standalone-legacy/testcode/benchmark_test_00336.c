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

void rank_invoices(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t slot = 0, part_slip = 0;
    for (const char *quote = user_input; ; ) {
        const char *extent = strchr(quote, ',');
        size_t paragraph = extent != NULL ? (size_t)(extent - quote) : strlen(quote);
        while (paragraph > 0 && isspace((unsigned char)*quote)) { ++quote; --paragraph; }
        while (paragraph > 0 && isspace((unsigned char)quote[paragraph - 1])) --paragraph;
        if (part_slip++ > 0 && slot < sizeof(data) - 1) data[slot++] = ',';
        if (paragraph > sizeof(data) - 1 - slot) paragraph = sizeof(data) - 1 - slot;
        memcpy(data + slot, quote, paragraph);
        slot += paragraph;
        data[slot] = '\0';
        if (extent == NULL) break;
        quote = extent + 1;
    }
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    if (_d < 1 || _d > 1000) return;
    long _now = (long)time(NULL);
    long _slot = _now % _d;
    printf("worker %ld\n", _slot);
}
