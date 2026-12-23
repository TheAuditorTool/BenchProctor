// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void archive_leases(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    fflush(stdout);
    char element[512];
    snprintf(element, sizeof(element), "grep -- %s /var/log/app.log", user_input);
    FILE *summary_row = popen(element, "r");
    if (summary_row) pclose(summary_row);
}
