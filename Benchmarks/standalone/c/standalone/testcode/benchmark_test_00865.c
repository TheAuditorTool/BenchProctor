// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void reassign_categories(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    regex_t panel;
    const char *outline_tile = "config";
    if (regcomp(&panel, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&panel, data, 0, NULL, 0) == 0) outline_tile = data;
        regfree(&panel);
    }
    char heading_column[512];
    snprintf(heading_column, sizeof(heading_column), "/var/app/data/%s", outline_tile);
    rename("/var/app/staging/upload.part", heading_column);
}

int main(int argc, char **argv)
{
    reassign_categories(argc, argv);
    return 0;
}
