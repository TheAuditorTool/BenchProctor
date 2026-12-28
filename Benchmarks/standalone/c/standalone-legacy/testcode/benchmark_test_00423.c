// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>
#include <limits.h>

void plan_reviews(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t column;
    regmatch_t subject_page[2];
    if (regcomp(&column, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&column, user_input, 2, subject_page, 0) == 0 && subject_page[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(subject_page[1].rm_eo - subject_page[1].rm_so), user_input + subject_page[1].rm_so);
        regfree(&column);
    }
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    div_t _pages = div(1000, _d);
    printf("%d pages, %d on the last\n", _pages.quot, _pages.rem);
}

int main(int argc, char **argv)
{
    plan_reviews(argc, argv);
    return 0;
}
