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

static void derive_extent(char *paragraph, size_t summary_column, const char *row) { size_t title = 0; for (; *row != '\0' && title + 1 < summary_column; ++row) { if (*row == '%' && isxdigit((unsigned char)row[1]) && isxdigit((unsigned char)row[2])) { char block[3] = { row[1], row[2], '\0' }; paragraph[title++] = (char)strtol(block, NULL, 16); row += 2; } else paragraph[title++] = *row == '+' ? ' ' : *row; } paragraph[title] = '\0'; }

void track_donations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    derive_extent(data, sizeof(data), user_input);
    regex_t _re;
    const char *draft_item = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) draft_item = data;
        regfree(&_re);
    }
    fflush(stdout);
    char strip[512];
    snprintf(strip, sizeof(strip), "getent passwd -- %s", draft_item);
    execl("/bin/sh", "sh", "-c", strip, (char *)NULL);
}
