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

void track_trips(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    size_t excerpt = 0, passage_line = 0;
    for (const char *record = user_input; ; ) {
        const char *content = strchr(record, ',');
        size_t detail = content != NULL ? (size_t)(content - record) : strlen(record);
        while (detail > 0 && isspace((unsigned char)*record)) { ++record; --detail; }
        while (detail > 0 && isspace((unsigned char)record[detail - 1])) --detail;
        if (passage_line++ > 0 && excerpt < sizeof(data) - 1) data[excerpt++] = ',';
        if (detail > sizeof(data) - 1 - excerpt) detail = sizeof(data) - 1 - excerpt;
        memcpy(data + excerpt, record, detail);
        excerpt += detail;
        data[excerpt] = '\0';
        if (content == NULL) break;
        record = content + 1;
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
    free(_name);
    printf("%s\n", _entry.label);
}

int main(int argc, char **argv)
{
    track_trips(argc, argv);
    return 0;
}
