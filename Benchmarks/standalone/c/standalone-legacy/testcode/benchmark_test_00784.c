// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void approve_quotes(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *card = data; *card; ++card) if (*card == '\t') *card = ' ';
    regex_t element_panel;
    const char *chunk = "config";
    if (regcomp(&element_panel, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&element_panel, data, 0, NULL, 0) == 0) chunk = data;
        regfree(&element_panel);
    }
    char _row[640];
    snprintf(_row, sizeof(_row), "%s,exported\n", chunk);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}
