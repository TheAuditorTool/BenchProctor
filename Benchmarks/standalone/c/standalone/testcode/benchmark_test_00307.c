// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void rank_branches(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t posting = 0, extent_lot = 0;
    for (const char *segment = user_input; ; ) {
        const char *detail = strchr(segment, ',');
        size_t fragment = detail != NULL ? (size_t)(detail - segment) : strlen(segment);
        while (fragment > 0 && isspace((unsigned char)*segment)) { ++segment; --fragment; }
        while (fragment > 0 && isspace((unsigned char)segment[fragment - 1])) --fragment;
        if (extent_lot++ > 0 && posting < sizeof(data) - 1) data[posting++] = ',';
        if (fragment > sizeof(data) - 1 - posting) fragment = sizeof(data) - 1 - posting;
        memcpy(data + posting, segment, fragment);
        posting += fragment;
        data[posting] = '\0';
        if (detail == NULL) break;
        segment = detail + 1;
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
    if (strchr(_p, ';') != NULL) { free(_p); return; }
    free(_p);
}
