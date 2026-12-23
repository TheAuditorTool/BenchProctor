// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void activate_branches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512] = "";
    size_t heading = 0, snapshot_panel = 0;
    for (const char *segment = user_input; ; ) {
        const char *item = strchr(segment, ',');
        size_t column = item != NULL ? (size_t)(item - segment) : strlen(segment);
        while (column > 0 && isspace((unsigned char)*segment)) { ++segment; --column; }
        while (column > 0 && isspace((unsigned char)segment[column - 1])) --column;
        if (snapshot_panel++ > 0 && heading < sizeof(data) - 1) data[heading++] = ',';
        if (column > sizeof(data) - 1 - heading) column = sizeof(data) - 1 - heading;
        memcpy(data + heading, segment, column);
        heading += column;
        data[heading] = '\0';
        if (item == NULL) break;
        segment = item + 1;
    }
    char sheet_item[512];
    size_t entry = 0;
    for (const char *sentence = data; *sentence != '\0' && entry + 2 < sizeof(sheet_item); ++sentence) { if (*sentence == '%') sheet_item[entry++] = '%'; sheet_item[entry++] = *sentence; }
    sheet_item[entry] = '\0';
    fprintf(stderr, sheet_item);
    fputc('\n', stderr);
}
