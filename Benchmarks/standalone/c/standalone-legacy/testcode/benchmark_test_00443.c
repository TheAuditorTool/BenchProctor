// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void confirm_lots(int argc, char **argv)
{
    (void)argc; (void)argv;
    char chunk[256];
    chunk[0] = '\0';
    FILE *detail_field = fopen("/tmp/data", "r");
    if (detail_field != NULL) {
        if (fgets(chunk, sizeof(chunk), detail_field) == NULL) chunk[0] = '\0';
        fclose(detail_field);
    }
    chunk[strcspn(chunk, "\n")] = '\0';
    const char *user_input = chunk;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    regex_t snapshot;
    const char *cell = "config";
    if (regcomp(&snapshot, "^[a-zA-Z0-9 !#%'()+,./:;=@_|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&snapshot, data, 0, NULL, 0) == 0) cell = data;
        regfree(&snapshot);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", cell, (long)time(NULL));
        fclose(_exp);
    }
}
