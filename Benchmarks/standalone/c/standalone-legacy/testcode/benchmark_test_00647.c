// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void approve_facilities(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t _rx;
    regmatch_t _rxm[2];
    if (regcomp(&_rx, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&_rx, user_input, 2, _rxm, 0) == 0 && _rxm[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(_rxm[1].rm_eo - _rxm[1].rm_so), user_input + _rxm[1].rm_so);
        regfree(&_rx);
    }
    regex_t _re;
    const char *arg = "asc";
    if (regcomp(&_re, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) arg = data;
        regfree(&_re);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", arg, (long)time(NULL));
        fclose(_exp);
    }
}
