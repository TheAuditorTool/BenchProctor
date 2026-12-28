// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void notify_receipts(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    size_t page = 0, summary_unit = 0;
    for (const char *detail = user_input; ; ) {
        const char *record = strchr(detail, ',');
        size_t segment = record != NULL ? (size_t)(record - detail) : strlen(detail);
        while (segment > 0 && isspace((unsigned char)*detail)) { ++detail; --segment; }
        while (segment > 0 && isspace((unsigned char)detail[segment - 1])) --segment;
        if (summary_unit++ > 0 && page < sizeof(data) - 1) data[page++] = ',';
        if (segment > sizeof(data) - 1 - page) segment = sizeof(data) - 1 - page;
        memcpy(data + page, detail, segment);
        page += segment;
        data[page] = '\0';
        if (record == NULL) break;
        detail = record + 1;
    }
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("showing region %s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    free(_p);
    char _first = _p[0];
    printf("%c\n", _first);
}

int main(int argc, char **argv)
{
    notify_receipts(argc, argv);
    return 0;
}
