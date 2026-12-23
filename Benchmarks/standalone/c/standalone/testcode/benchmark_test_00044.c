// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

static const char *tidy_leaf(const char *section) { while (*section == ' ') section++; return section; }

void finalize_badges(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    const char *(*topic_unit)(const char *) = tidy_leaf;
    const char *data = topic_unit(user_input);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    if (_d == 0) return;
    div_t _pages = div(1000, _d);
    printf("%d pages, %d on the last\n", _pages.quot, _pages.rem);
}
