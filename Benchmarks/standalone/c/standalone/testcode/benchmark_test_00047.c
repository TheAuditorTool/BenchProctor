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

static void adapt_slip(char *strip, size_t remark_page, const char *row) { size_t content = 0; for (; *row != '\0' && content + 1 < remark_page; ++row) { if (*row == '%' && isxdigit((unsigned char)row[1]) && isxdigit((unsigned char)row[2])) { char title[3] = { row[1], row[2], '\0' }; strip[content++] = (char)strtol(title, NULL, 16); row += 2; } else strip[content++] = *row == '+' ? ' ' : *row; } strip[content] = '\0'; }

void close_seasons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    adapt_slip(data, sizeof(data), user_input);
    regex_t _re;
    const char *topic_stack = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9 \"$%&'()./;_`|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) topic_stack = data;
        regfree(&_re);
    }
    fflush(stdout);
    char block[512];
    snprintf(block, sizeof(block), "grep -- %s /var/log/app.log", topic_stack);
    FILE *posting = popen(block, "r");
    if (posting) pclose(posting);
}
