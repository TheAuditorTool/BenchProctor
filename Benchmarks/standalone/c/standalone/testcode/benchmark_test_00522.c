// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void approve_pledges(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char record[600];
    size_t posting_extent = 0;
    if (data[0] == '=' || data[0] == '+' || data[0] == '-' || data[0] == '@' || data[0] == '\t' || data[0] == '\r') record[posting_extent++] = '\'';
    for (const char *segment_sheet = data; *segment_sheet && posting_extent < sizeof(record) - 2; ++segment_sheet) {
        if (*segment_sheet == '"') record[posting_extent++] = '"';
        record[posting_extent++] = *segment_sheet;
    }
    record[posting_extent] = '\0';
    char _row[640];
    snprintf(_row, sizeof(_row), "\"%s\",exported\n", record);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    approve_pledges(argc, argv);
    return 0;
}
