// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void reschedule_subscriptions(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t detail = 0, passage_entry = 0;
    for (const char *listing = user_input; ; ) {
        const char *segment = strchr(listing, ',');
        size_t tile = segment != NULL ? (size_t)(segment - listing) : strlen(listing);
        while (tile > 0 && isspace((unsigned char)*listing)) { ++listing; --tile; }
        while (tile > 0 && isspace((unsigned char)listing[tile - 1])) --tile;
        if (passage_entry++ > 0 && detail < sizeof(data) - 1) data[detail++] = ',';
        if (tile > sizeof(data) - 1 - detail) tile = sizeof(data) - 1 - detail;
        memcpy(data + detail, listing, tile);
        detail += tile;
        data[detail] = '\0';
        if (segment == NULL) break;
        listing = segment + 1;
    }
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("format=%s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    printf("%s\n", _p);
    if (strchr(_p, ';') != NULL) free(_p);
    free(_p);
}
