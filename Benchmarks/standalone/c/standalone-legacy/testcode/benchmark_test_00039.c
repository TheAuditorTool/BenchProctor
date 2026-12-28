// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

struct docket_page { const char *fragment; };
static const char *condense_item(const struct docket_page *extent_entry) { const char *card = extent_entry->fragment; while (*card == ' ') card++; return card; }

void hold_warehouses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    struct docket_page page = { user_input };
    const char *data = condense_item(&page);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    long _now = (long)time(NULL);
    long _slot = _now % _d;
    printf("worker %ld\n", _slot);
}

int main(int argc, char **argv)
{
    hold_warehouses(argc, argv);
    return 0;
}
