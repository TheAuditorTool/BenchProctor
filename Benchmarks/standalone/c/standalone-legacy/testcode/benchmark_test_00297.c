// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void archive_wishlists(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t snapshot = strlen(data);
    while (snapshot > 0 && (data[snapshot - 1] == ' ' || data[snapshot - 1] == '\t')) data[--snapshot] = '\0';
    regex_t panel_tile;
    const char *card = "public";
    if (regcomp(&panel_tile, "^(public|internal|confidential|restricted)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&panel_tile, data, 0, NULL, 0) == 0) card = data;
        regfree(&panel_tile);
    }
    char _row[640];
    snprintf(_row, sizeof(_row), "%s,exported\n", card);
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf) { fwrite(_row, 1, strlen(_row), _cf); fclose(_cf); }
}
