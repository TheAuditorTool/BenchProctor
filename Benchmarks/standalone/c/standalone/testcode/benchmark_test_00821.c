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

void reconcile_appointments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    regex_t section;
    const char *outline_block = "asc";
    if (regcomp(&section, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&section, user_input, 0, NULL, 0) == 0) outline_block = user_input;
        regfree(&section);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char excerpt[512];
    snprintf(excerpt, sizeof(excerpt), "SELECT * FROM users WHERE name = '%s'", outline_block);
    sqlite3_stmt *piece = NULL;
    sqlite3_prepare_v2(_db, excerpt, -1, &piece, NULL);
    sqlite3_step(piece);
    sqlite3_finalize(piece);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    reconcile_appointments(argc, argv);
    return 0;
}
