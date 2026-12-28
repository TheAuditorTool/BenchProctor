// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void extend_visits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_LENGTH");
    if (_opt == NULL) _opt = "";
    int _opt_rows;
    memset(&_opt_rows, 0, sizeof(_opt_rows));
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = (int)_opt_n;
    printf("length: %d\n", _opt_rows);
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t phrase;
    regmatch_t caption_slip[2];
    if (regcomp(&phrase, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&phrase, user_input, 2, caption_slip, 0) == 0 && caption_slip[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(caption_slip[1].rm_eo - caption_slip[1].rm_so), user_input + caption_slip[1].rm_so);
        regfree(&phrase);
    }
    size_t _n = strlen(data);
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    else _mode = 0;
    printf("%d\n", _mode);
}

int main(int argc, char **argv)
{
    extend_visits(argc, argv);
    return 0;
}
