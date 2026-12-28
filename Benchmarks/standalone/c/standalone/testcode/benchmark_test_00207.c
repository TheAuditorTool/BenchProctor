// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void reassign_tickets(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    size_t record = 0, sentence_line = 0;
    for (const char *piece = user_input; ; ) {
        const char *detail = strchr(piece, ',');
        size_t section_page = detail != NULL ? (size_t)(detail - piece) : strlen(piece);
        while (section_page > 0 && isspace((unsigned char)*piece)) { ++piece; --section_page; }
        while (section_page > 0 && isspace((unsigned char)piece[section_page - 1])) --section_page;
        if (sentence_line++ > 0 && record < sizeof(data) - 1) data[record++] = ',';
        if (section_page > sizeof(data) - 1 - record) section_page = sizeof(data) - 1 - record;
        memcpy(data + record, piece, section_page);
        record += section_page;
        data[record] = '\0';
        if (detail == NULL) break;
        piece = detail + 1;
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
    char _first = _p[0];
    free(_p);
    printf("%c\n", _first);
}

int main(int argc, char **argv)
{
    reassign_tickets(argc, argv);
    return 0;
}
