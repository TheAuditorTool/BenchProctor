// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <syslog.h>

void submit_clinics(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    if (strncmp(data, "true", 4) != 0 && strncmp(data, "false", 5) != 0) return;
    const char *arg = strncmp(data, "true", 4) == 0 ? "true" : "false";
    openlog("app", LOG_PID, LOG_AUTH);
    syslog(LOG_WARNING, "login attempt user=%s", arg);
    closelog();
}
