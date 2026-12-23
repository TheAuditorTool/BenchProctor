// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void submit_tours(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t snapshot = strlen(data);
    while (snapshot > 0 && (data[snapshot - 1] == ' ' || data[snapshot - 1] == '\t')) data[--snapshot] = '\0';
    regex_t element_panel;
    const char *cell = "config";
    if (regcomp(&element_panel, "^[a-zA-Z0-9 !#%'()+,./:;=@_|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&element_panel, data, 0, NULL, 0) == 0) cell = data;
        regfree(&element_panel);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", cell, (long)time(NULL));
        fclose(_exp);
    }
}
