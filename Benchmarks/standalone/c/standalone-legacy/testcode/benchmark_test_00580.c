// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void rank_segments(int argc, char **argv)
{
    (void)argc; (void)argv;
    char column[256];
    column[0] = '\0';
    FILE *fragment_line = fopen("/tmp/data", "r");
    if (fragment_line != NULL) {
        if (fgets(column, sizeof(column), fragment_line) == NULL) column[0] = '\0';
        fclose(fragment_line);
    }
    column[strcspn(column, "\n")] = '\0';
    const char *user_input = column;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    regex_t cell;
    const char *card = "config";
    if (regcomp(&cell, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&cell, data, 0, NULL, 0) == 0) card = data;
        regfree(&cell);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", card, (long)time(NULL));
        fclose(_exp);
    }
}
