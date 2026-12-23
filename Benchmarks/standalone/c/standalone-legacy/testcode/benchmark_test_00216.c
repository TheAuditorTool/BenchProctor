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

static void prepare_unit(char *remark, size_t section_row, const char *quote) { size_t title = 0; for (; *quote != '\0' && title + 1 < section_row; ++quote) { if (*quote == '%' && isxdigit((unsigned char)quote[1]) && isxdigit((unsigned char)quote[2])) { char paragraph[3] = { quote[1], quote[2], '\0' }; remark[title++] = (char)strtol(paragraph, NULL, 16); quote += 2; } else remark[title++] = *quote == '+' ? ' ' : *quote; } remark[title] = '\0'; }

void summarize_vendors(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    prepare_unit(data, sizeof(data), user_input);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    int _r = 100 / _d;
    printf("%d%%\n", _r);
}
