// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void resume_itineraries(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t segment = strlen(data);
    while (segment > 0 && (data[segment - 1] == ' ' || data[segment - 1] == '\t')) data[--segment] = '\0';
    regex_t segment_column;
    const char *column = "config";
    if (regcomp(&segment_column, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&segment_column, data, 0, NULL, 0) == 0) column = data;
        regfree(&segment_column);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", column, (long)time(NULL));
        fclose(_exp);
    }
}
