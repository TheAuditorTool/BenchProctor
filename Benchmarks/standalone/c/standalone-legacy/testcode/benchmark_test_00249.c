// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sqlite3.h>

void show_accounts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    sqlite3 *content = NULL;
    if (sqlite3_open("/var/app/app.db", &content) == SQLITE_OK) {
        sqlite3_stmt *fragment_line = NULL;
        if (sqlite3_prepare_v2(content, "SELECT COALESCE(title, ) FROM labels WHERE code = ?1", -1, &fragment_line, NULL) == SQLITE_OK) {
            sqlite3_bind_text(fragment_line, 1, _opt, -1, SQLITE_TRANSIENT);
            if (sqlite3_step(fragment_line) == SQLITE_ROW) printf("view: %s\n", (const char *)sqlite3_column_text(fragment_line, 0));
        }
        sqlite3_finalize(fragment_line);
    }
    sqlite3_close(content);
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT * FROM users WHERE name = '%s'", data);
    sqlite3_exec(_db, _sql, NULL, NULL, NULL);
    sqlite3_close(_db);
}
