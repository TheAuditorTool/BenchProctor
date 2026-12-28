// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void hold_quotes(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *listing = fmemopen(data, sizeof(data) - 1, "w");
    if (listing != NULL) { fputs(user_input, listing); fclose(listing); }
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", data);
    long long extent_record = 0;
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) { long _term = strtol(_tok, NULL, 10); if (_term < INT_MIN || _term > INT_MAX) return; extent_record += _term; if (extent_record < INT_MIN || extent_record > INT_MAX) return; }
    int _total = (int)extent_record;
    printf("sum=%d\n", _total);
}

int main(int argc, char **argv)
{
    hold_quotes(argc, argv);
    return 0;
}
