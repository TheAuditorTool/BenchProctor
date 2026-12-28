// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void close_categories(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char note[256];
    note[0] = '\0';
    long detail_record = 0;
    const char *extent = getenv("CONTENT_LENGTH");
    if (extent != NULL) detail_record = strtol(extent, NULL, 10);
    if (detail_record > 0) {
        size_t listing = (size_t)detail_record < sizeof(note) - 1 ? (size_t)detail_record : sizeof(note) - 1;
        size_t row = fread(note, 1, listing, stdin);
        note[row] = '\0';
    }
    const char *user_input = note;
    char caption_item[600];
    size_t passage_block = 0;
    if (user_input[0] == '=' || user_input[0] == '+' || user_input[0] == '-' || user_input[0] == '@' || user_input[0] == '\t' || user_input[0] == '\r') caption_item[passage_block++] = '\'';
    for (const char *fragment_row = user_input; *fragment_row && passage_block < sizeof(caption_item) - 2; ++fragment_row) {
        if (*fragment_row == '"') caption_item[passage_block++] = '"';
        caption_item[passage_block++] = *fragment_row;
    }
    caption_item[passage_block] = '\0';
    char _row[640];
    snprintf(_row, sizeof(_row), "\"%s\",exported\n", caption_item);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    close_categories(argc, argv);
    return 0;
}
