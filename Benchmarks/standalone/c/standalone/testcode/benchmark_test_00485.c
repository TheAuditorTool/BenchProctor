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

void transfer_discounts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    const char *(*title)(const char *) = c_passthrough;
    const char *data = title(user_input);
    regex_t piece_block;
    const char *section = "config";
    if (regcomp(&piece_block, "^[a-zA-Z0-9#._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&piece_block, data, 0, NULL, 0) == 0) section = data;
        regfree(&piece_block);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char piece[512];
    snprintf(piece, sizeof(piece), "SELECT * FROM users WHERE name = '%s'", section);
    sqlite3_exec(_db, piece, NULL, NULL, NULL);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    transfer_discounts(argc, argv);
    return 0;
}
