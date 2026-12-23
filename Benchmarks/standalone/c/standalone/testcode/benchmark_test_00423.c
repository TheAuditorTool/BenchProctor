// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <syslog.h>

void pin_returns(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    openlog("app", LOG_PID, LOG_USER);
    static const char *const phrase[] = { "Notice: %s", "Hinweis: %s" };
    const char *portion_sheet = getenv("APP_LOCALE");
    const char *passage = phrase[portion_sheet != NULL && strncmp(portion_sheet, "de", 2) == 0];
    syslog(LOG_NOTICE, passage, data);
    closelog();
}
