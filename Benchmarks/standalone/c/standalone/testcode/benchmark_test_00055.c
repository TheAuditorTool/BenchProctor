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

void plan_dispatches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    sqlite3 *strip = NULL;
    if (sqlite3_open("/var/app/app.db", &strip) == SQLITE_OK) {
        sqlite3_stmt *remark_part = NULL;
        if (sqlite3_prepare_v2(strip, "SELECT COALESCE(title, ) FROM labels WHERE code = ?1", -1, &remark_part, NULL) == SQLITE_OK) {
            sqlite3_bind_text(remark_part, 1, _opt, -1, SQLITE_TRANSIENT);
            if (sqlite3_step(remark_part) == SQLITE_ROW) printf("client=%s\n", (const char *)sqlite3_column_text(remark_part, 0));
        }
        sqlite3_finalize(remark_part);
    }
    sqlite3_close(strip);
    regex_t summary;
    const char *topic = "asc";
    if (regcomp(&summary, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&summary, data, 0, NULL, 0) == 0) topic = data;
        regfree(&summary);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT * FROM users WHERE name = '%s'", topic);
    sqlite3_stmt *_stmt = NULL;
    sqlite3_prepare_v2(_db, _sql, -1, &_stmt, NULL);
    sqlite3_step(_stmt);
    sqlite3_finalize(_stmt);
    sqlite3_close(_db);
}
