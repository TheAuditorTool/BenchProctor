// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>
#include <limits.h>

static void assemble_page(char *strip, size_t detail_record, const char *page) { size_t chunk = 0; for (; *page != '\0' && chunk + 1 < detail_record; ++page) { if (*page == '%' && isxdigit((unsigned char)page[1]) && isxdigit((unsigned char)page[2])) { char segment[3] = { page[1], page[2], '\0' }; strip[chunk++] = (char)strtol(segment, NULL, 16); page += 2; } else strip[chunk++] = *page == '+' ? ' ' : *page; } strip[chunk] = '\0'; }

void cancel_reviews(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    assemble_page(data, sizeof(data), user_input);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    int _r = 100 / _d;
    printf("%d%%\n", _r);
}

int main(int argc, char **argv)
{
    cancel_reviews(argc, argv);
    return 0;
}
