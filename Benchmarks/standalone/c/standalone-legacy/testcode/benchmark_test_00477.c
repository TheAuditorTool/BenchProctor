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

static void regroup_record(char *segment, size_t topic_row, const char *page) { size_t column = 0; for (; *page != '\0' && column + 1 < topic_row; ++page) { if (*page == '%' && isxdigit((unsigned char)page[1]) && isxdigit((unsigned char)page[2])) { char card[3] = { page[1], page[2], '\0' }; segment[column++] = (char)strtol(card, NULL, 16); page += 2; } else segment[column++] = *page == '+' ? ' ' : *page; } segment[column] = '\0'; }

void prioritize_orders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    regroup_record(data, sizeof(data), user_input);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    if (_d <= 0) _d = 25;
    int _r = 100 / _d;
    printf("%d%%\n", _r);
}

int main(int argc, char **argv)
{
    prioritize_orders(argc, argv);
    return 0;
}
