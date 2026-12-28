// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>
#include <ctype.h>

void reassign_reservations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    char field[4096];
    char strip_entry[1024];
    snprintf(strip_entry, sizeof(strip_entry), "/var/app/data/%s", _opt);
    if (realpath(strip_entry, field) != NULL && strncmp(field, "/var/app/data/", 14) == 0) printf("listing=%s\n", field);
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t note = 0, caption = 0;
    for (const char *cell = user_input; ; ) {
        const char *sample_line = strchr(cell, ',');
        size_t entry = sample_line != NULL ? (size_t)(sample_line - cell) : strlen(cell);
        while (entry > 0 && isspace((unsigned char)*cell)) { ++cell; --entry; }
        while (entry > 0 && isspace((unsigned char)cell[entry - 1])) --entry;
        if (caption++ > 0 && note < sizeof(data) - 1) data[note++] = ',';
        if (entry > sizeof(data) - 1 - note) entry = sizeof(data) - 1 - note;
        memcpy(data + note, cell, entry);
        note += entry;
        data[note] = '\0';
        if (sample_line == NULL) break;
        cell = sample_line + 1;
    }
    regex_t quote;
    const char *row_slip = "config";
    if (regcomp(&quote, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&quote, data, 0, NULL, 0) == 0) row_slip = data;
        regfree(&quote);
    }
    char caption_piece[512];
    snprintf(caption_piece, sizeof(caption_piece), "/var/app/data/%s", row_slip);
    remove(caption_piece);
}

int main(int argc, char **argv)
{
    reassign_reservations(argc, argv);
    return 0;
}
