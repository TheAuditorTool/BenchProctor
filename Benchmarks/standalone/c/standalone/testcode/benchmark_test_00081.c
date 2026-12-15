// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <syslog.h>

void batch_forecasts(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    openlog("app", LOG_PID, LOG_AUTH);
    syslog(LOG_WARNING, "login attempt user=%s", data);
    closelog();
}
