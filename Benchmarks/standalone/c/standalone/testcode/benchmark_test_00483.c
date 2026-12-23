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

void hold_payments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512] = "";
    size_t notice = 0, listing_field = 0;
    for (const char *segment = user_input; ; ) {
        const char *section = strchr(segment, ',');
        size_t strip = section != NULL ? (size_t)(section - segment) : strlen(segment);
        while (strip > 0 && isspace((unsigned char)*segment)) { ++segment; --strip; }
        while (strip > 0 && isspace((unsigned char)segment[strip - 1])) --strip;
        if (listing_field++ > 0 && notice < sizeof(data) - 1) data[notice++] = ',';
        if (strip > sizeof(data) - 1 - notice) strip = sizeof(data) - 1 - notice;
        memcpy(data + notice, segment, strip);
        notice += strip;
        data[notice] = '\0';
        if (section == NULL) break;
        segment = section + 1;
    }
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n != 0) printf("page: %ld\n", 1000 / _opt_n);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    if (_d < 1 || _d > 1000) return;
    div_t _pages = div(1000, _d);
    printf("%d pages, %d on the last\n", _pages.quot, _pages.rem);
}
