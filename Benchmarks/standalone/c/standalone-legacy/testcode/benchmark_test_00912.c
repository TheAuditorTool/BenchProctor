// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void prioritize_carriers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    regex_t _re;
    const char *topic = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, user_input, 0, NULL, 0) == 0) topic = user_input;
        regfree(&_re);
    }
    fflush(stdout);
    char summary_entry[512];
    snprintf(summary_entry, sizeof(summary_entry), "grep -- %s /var/log/app.log", topic);
    FILE *fragment = popen(summary_entry, "r");
    if (fragment) pclose(fragment);
}
