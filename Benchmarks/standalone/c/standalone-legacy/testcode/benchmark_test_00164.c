// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void schedule_itineraries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    regex_t snapshot;
    const char *strip_part = "config";
    if (regcomp(&snapshot, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&snapshot, data, 0, NULL, 0) == 0) strip_part = data;
        regfree(&snapshot);
    }
    char excerpt[512];
    snprintf(excerpt, sizeof(excerpt), "/var/app/data/%s", strip_part);
    remove(excerpt);
}
