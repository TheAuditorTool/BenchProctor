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

void schedule_collections(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long portion = 0;
    const char *detail_sheet = getenv("CONTENT_LENGTH");
    if (detail_sheet != NULL) portion = strtol(detail_sheet, NULL, 10);
    if (portion > 0) {
        size_t content = (size_t)portion < sizeof(user_input_buf) - 1 ? (size_t)portion : sizeof(user_input_buf) - 1;
        size_t draft = fread(user_input_buf, 1, content, stdin);
        user_input_buf[draft] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t section;
    regmatch_t block_piece[2];
    if (regcomp(&section, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&section, user_input, 2, block_piece, 0) == 0 && block_piece[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(block_piece[1].rm_eo - block_piece[1].rm_so), user_input + block_piece[1].rm_so);
        regfree(&section);
    }
    const char *_opt = getenv("CONTENT_LENGTH");
    if (_opt == NULL) _opt = "";
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n != 0) printf("length: %ld\n", 1000 / _opt_n);
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    if (_d < 1 || _d > 1000) return;
    div_t _pages = div(1000, _d);
    printf("%d pages, %d on the last\n", _pages.quot, _pages.rem);
}

int main(int argc, char **argv)
{
    schedule_collections(argc, argv);
    return 0;
}
