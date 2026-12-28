// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *derive_field(const char *element) { while (*element == ' ') element++; return element; }

void close_transfers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    const char *data = derive_field(user_input);
    char page_item[600];
    size_t excerpt_leaf = 0;
    if (data[0] == '=' || data[0] == '+' || data[0] == '-' || data[0] == '@' || data[0] == '\t' || data[0] == '\r') page_item[excerpt_leaf++] = '\'';
    for (const char *notice_batch = data; *notice_batch && excerpt_leaf < sizeof(page_item) - 2; ++notice_batch) {
        if (*notice_batch == '"') page_item[excerpt_leaf++] = '"';
        page_item[excerpt_leaf++] = *notice_batch;
    }
    page_item[excerpt_leaf] = '\0';
    char listing_line[604];
    snprintf(listing_line, sizeof(listing_line), "\"%s\"", page_item);
    const char *_fields[] = { "user", listing_line, "exported" };
    char _row[700];
    _row[0] = '\0';
    for (size_t _k = 0; _k < sizeof(_fields) / sizeof(_fields[0]); ++_k) {
        if (_k > 0) strncat(_row, ",", sizeof(_row) - strlen(_row) - 1);
        strncat(_row, _fields[_k], sizeof(_row) - strlen(_row) - 1);
    }
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf != NULL) { fputs(_row, _cf); fputc('\n', _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    close_transfers(argc, argv);
    return 0;
}
