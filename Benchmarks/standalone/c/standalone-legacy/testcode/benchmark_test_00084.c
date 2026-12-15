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

void schedule_assets(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    regex_t _re;
    const char *arg = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9 %._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, user_input, 0, NULL, 0) == 0) arg = user_input;
        regfree(&_re);
    }
    openlog("app", LOG_PID, LOG_AUTH);
    syslog(LOG_WARNING, "login attempt user=%s", arg);
    closelog();
}
