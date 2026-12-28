// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>
#include <libgen.h>

void pin_seasons(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char cell[512];
    snprintf(cell, sizeof(cell), "%s", _opt);
    printf("locale=%s\n", basename(cell));
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    regex_t text_record;
    const char *entry = "config";
    if (regcomp(&text_record, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&text_record, data, 0, NULL, 0) == 0) entry = data;
        regfree(&text_record);
    }
    char tile[512];
    snprintf(tile, sizeof(tile), "/var/app/data/%s", entry);
    rename("/var/app/staging/upload.part", tile);
}

int main(int argc, char **argv)
{
    pin_seasons(argc, argv);
    return 0;
}
