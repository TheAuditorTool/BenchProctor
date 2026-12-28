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

void resume_segments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t page;
    regmatch_t subject_lot[2];
    if (regcomp(&page, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&page, user_input, 2, subject_lot, 0) == 0 && subject_lot[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(subject_lot[1].rm_eo - subject_lot[1].rm_so), user_input + subject_lot[1].rm_so);
        regfree(&page);
    }
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    if (_d <= 0) _d = 25;
    div_t _pages = div(1000, _d);
    printf("%d pages, %d on the last\n", _pages.quot, _pages.rem);
}

int main(int argc, char **argv)
{
    resume_segments(argc, argv);
    return 0;
}
