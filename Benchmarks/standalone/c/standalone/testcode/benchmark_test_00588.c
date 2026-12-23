// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <syslog.h>
#include <regex.h>

void show_dispatches(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    regex_t excerpt;
    regmatch_t phrase_row[2];
    if (regcomp(&excerpt, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&excerpt, user_input, 2, phrase_row, 0) == 0 && phrase_row[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(phrase_row[1].rm_eo - phrase_row[1].rm_so), user_input + phrase_row[1].rm_so);
        regfree(&excerpt);
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_fmt[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 2 < sizeof(_opt_fmt); ++_opt_c) { if (*_opt_c == '%') _opt_fmt[_opt_w++] = '%'; _opt_fmt[_opt_w++] = *_opt_c; }
    _opt_fmt[_opt_w] = '\0';
    printf(_opt_fmt);
    printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, data);
    closelog();
}
