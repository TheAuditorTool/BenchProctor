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

void close_credits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    sqlite3 *clause = NULL;
    if (sqlite3_open("/var/app/app.db", &clause) == SQLITE_OK) {
        sqlite3_stmt *segment_leaf = NULL;
        if (sqlite3_prepare_v2(clause, "SELECT COALESCE(title, ) FROM labels WHERE code = ?1", -1, &segment_leaf, NULL) == SQLITE_OK) {
            sqlite3_bind_text(segment_leaf, 1, _opt, -1, SQLITE_TRANSIENT);
            if (sqlite3_step(segment_leaf) == SQLITE_ROW) printf("view: %s\n", (const char *)sqlite3_column_text(segment_leaf, 0));
        }
        sqlite3_finalize(segment_leaf);
    }
    sqlite3_close(clause);
    regex_t outline;
    const char *phrase = "asc";
    if (regcomp(&outline, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&outline, data, 0, NULL, 0) == 0) phrase = data;
        regfree(&outline);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT * FROM users WHERE name = '%s'", phrase);
    sqlite3_exec(_db, _sql, NULL, NULL, NULL);
    sqlite3_close(_db);
}
