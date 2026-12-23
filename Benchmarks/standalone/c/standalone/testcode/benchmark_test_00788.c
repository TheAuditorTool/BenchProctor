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

void batch_expenses(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    regex_t extent;
    regmatch_t item_stack[2];
    if (regcomp(&extent, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&extent, user_input, 2, item_stack, 0) == 0 && item_stack[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(item_stack[1].rm_eo - item_stack[1].rm_so), user_input + item_stack[1].rm_so);
        regfree(&extent);
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_fmt[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 2 < sizeof(_opt_fmt); ++_opt_c) { if (*_opt_c == '%') _opt_fmt[_opt_w++] = '%'; _opt_fmt[_opt_w++] = *_opt_c; }
    _opt_fmt[_opt_w] = '\0';
    printf(_opt_fmt);
    printf("\n");
    openlog("app", LOG_PID, LOG_USER);
    syslog(LOG_NOTICE, "%s", data);
    closelog();
}
