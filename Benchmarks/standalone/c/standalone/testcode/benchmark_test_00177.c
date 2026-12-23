// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void resume_appointments(int argc, char **argv)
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
    regex_t strip;
    regmatch_t item_page[2];
    if (regcomp(&strip, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&strip, user_input, 2, item_page, 0) == 0 && item_page[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(item_page[1].rm_eo - item_page[1].rm_so), user_input + item_page[1].rm_so);
        regfree(&strip);
    }
    size_t _n = strlen(data);
    int _mode;
    int column = 0;
    if (_n > 64) { _mode = 2; column = 1; }
    else if (_n > 0) { _mode = 1; column = 1; }
    if (column) printf("%d\n", _mode);
}
