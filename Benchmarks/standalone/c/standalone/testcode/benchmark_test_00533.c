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

void prioritize_locations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long phrase = 0;
    const char *outline_page = getenv("CONTENT_LENGTH");
    if (outline_page != NULL) phrase = strtol(outline_page, NULL, 10);
    if (phrase > 0) {
        size_t piece = (size_t)phrase < sizeof(user_input_buf) - 1 ? (size_t)phrase : sizeof(user_input_buf) - 1;
        size_t content = fread(user_input_buf, 1, piece, stdin);
        user_input_buf[content] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t draft;
    regmatch_t excerpt_slip[2];
    if (regcomp(&draft, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&draft, user_input, 2, excerpt_slip, 0) == 0 && excerpt_slip[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(excerpt_slip[1].rm_eo - excerpt_slip[1].rm_so), user_input + excerpt_slip[1].rm_so);
        regfree(&draft);
    }
    const char *_opt = getenv("CONTENT_LENGTH");
    if (_opt == NULL) _opt = "";
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n != 0) printf("length: %ld\n", 1000 / _opt_n);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    div_t _pages = div(1000, _d);
    printf("%d pages, %d on the last\n", _pages.quot, _pages.rem);
}

int main(int argc, char **argv)
{
    prioritize_locations(argc, argv);
    return 0;
}
