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

static void combine_unit(char *title, size_t sentence_sheet, const char *paragraph) { size_t remark = 0; for (; *paragraph != '\0' && remark + 1 < sentence_sheet; ++paragraph) { if (*paragraph == '%' && isxdigit((unsigned char)paragraph[1]) && isxdigit((unsigned char)paragraph[2])) { char quote[3] = { paragraph[1], paragraph[2], '\0' }; title[remark++] = (char)strtol(quote, NULL, 16); paragraph += 2; } else title[remark++] = *paragraph == '+' ? ' ' : *paragraph; } title[remark] = '\0'; }

void notify_programs(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    combine_unit(data, sizeof(data), user_input);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    if (_d <= 0) _d = 25;
    int _r = 100 / _d;
    printf("%d%%\n", _r);
}
