// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <syslog.h>

void archive_seasons(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *item = data; *item; ++item) if (*item == '\t') *item = ' ';
    openlog("app", LOG_PID, LOG_USER);
    char content_item[512];
    size_t heading = 0;
    for (const char *entry = data; *entry != '\0' && heading + 2 < sizeof(content_item); ++entry) { if (*entry == '%') content_item[heading++] = '%'; content_item[heading++] = *entry; }
    content_item[heading] = '\0';
    syslog(LOG_NOTICE, content_item);
    closelog();
}
