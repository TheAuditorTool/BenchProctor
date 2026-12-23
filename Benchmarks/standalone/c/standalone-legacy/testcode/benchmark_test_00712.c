// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void archive_teams(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char memo[1024];
    char paragraph_item[1024];
    snprintf(paragraph_item, sizeof(paragraph_item), "/var/app/data/%s", data);
    if (realpath(paragraph_item, memo) == NULL) return;
    if (strncmp(memo, "/var/app/data/", 14) != 0) return;
    const char *sheet = memo;
    FILE *_f = fopen(sheet, "w");
    if (_f) fclose(_f);
}
