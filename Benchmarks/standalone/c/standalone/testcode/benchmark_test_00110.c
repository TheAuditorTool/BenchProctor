// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

struct c_entry { const char *label; };

void reassign_fleets(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    size_t page = 0, snapshot_field = 0;
    for (const char *content = user_input; ; ) {
        const char *record = strchr(content, ',');
        size_t segment = record != NULL ? (size_t)(record - content) : strlen(content);
        while (segment > 0 && isspace((unsigned char)*content)) { ++content; --segment; }
        while (segment > 0 && isspace((unsigned char)content[segment - 1])) --segment;
        if (snapshot_field++ > 0 && page < sizeof(data) - 1) data[page++] = ',';
        if (segment > sizeof(data) - 1 - page) segment = sizeof(data) - 1 - page;
        memcpy(data + page, content, segment);
        page += segment;
        data[page] = '\0';
        if (record == NULL) break;
        content = record + 1;
    }
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("format: %s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char *_name = malloc(strlen(data) + 1);
    if (_name == NULL) return;
    strcpy(_name, data);
    struct c_entry _entry = { _name };
    printf("%s\n", _entry.label);
    free(_name);
}

int main(int argc, char **argv)
{
    reassign_fleets(argc, argv);
    return 0;
}
