// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sqlite3.h>
#include <regex.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void summarize_credits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    const char *(*element)(const char *) = c_passthrough;
    const char *data = element(user_input);
    regex_t item_lot;
    const char *excerpt = "config";
    if (regcomp(&item_lot, "^[a-zA-Z0-9 #'.;=_-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&item_lot, data, 0, NULL, 0) == 0) excerpt = data;
        regfree(&item_lot);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char piece[512];
    snprintf(piece, sizeof(piece), "SELECT * FROM users WHERE name = '%s'", excerpt);
    sqlite3_exec(_db, piece, NULL, NULL, NULL);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    summarize_credits(argc, argv);
    return 0;
}
