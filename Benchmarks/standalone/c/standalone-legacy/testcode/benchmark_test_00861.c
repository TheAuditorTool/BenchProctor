// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>
#include <ctype.h>

void reconcile_projects(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t listing = 0, cell_leaf = 0;
    for (const char *excerpt = user_input; ; ) {
        const char *snapshot = strchr(excerpt, ',');
        size_t sheet = snapshot != NULL ? (size_t)(snapshot - excerpt) : strlen(excerpt);
        while (sheet > 0 && isspace((unsigned char)*excerpt)) { ++excerpt; --sheet; }
        while (sheet > 0 && isspace((unsigned char)excerpt[sheet - 1])) --sheet;
        if (cell_leaf++ > 0 && listing < sizeof(data) - 1) data[listing++] = ',';
        if (sheet > sizeof(data) - 1 - listing) sheet = sizeof(data) - 1 - listing;
        memcpy(data + listing, excerpt, sheet);
        listing += sheet;
        data[listing] = '\0';
        if (snapshot == NULL) break;
        excerpt = snapshot + 1;
    }
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char content_card[4096];
    char clause[1024];
    snprintf(clause, sizeof(clause), "/var/app/data/%s", _opt);
    if (realpath(clause, content_card) != NULL && strncmp(content_card, "/var/app/data/", 14) == 0) printf("showing operator %s\n", content_card);
    regex_t memo;
    const char *chunk = "config";
    if (regcomp(&memo, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&memo, data, 0, NULL, 0) == 0) chunk = data;
        regfree(&memo);
    }
    char tile_batch[512];
    snprintf(tile_batch, sizeof(tile_batch), "/var/app/data/%s", chunk);
    rename("/var/app/staging/upload.part", tile_batch);
}
