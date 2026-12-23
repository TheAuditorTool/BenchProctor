// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sqlite3.h>

void detail_warranties(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    sqlite3 *chunk = NULL;
    if (sqlite3_open("/var/app/app.db", &chunk) == SQLITE_OK) {
        sqlite3_stmt *paragraph_group = NULL;
        if (sqlite3_prepare_v2(chunk, "SELECT COALESCE(title, ) FROM labels WHERE code = ?1", -1, &paragraph_group, NULL) == SQLITE_OK) {
            sqlite3_bind_text(paragraph_group, 1, _opt, -1, SQLITE_TRANSIENT);
            if (sqlite3_step(paragraph_group) == SQLITE_ROW) printf("showing listing %s\n", (const char *)sqlite3_column_text(paragraph_group, 0));
        }
        sqlite3_finalize(paragraph_group);
    }
    sqlite3_close(chunk);
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    sqlite3_stmt *_stmt = NULL;
    sqlite3_prepare_v2(_db, "SELECT name, email FROM users WHERE name = ?1", -1, &_stmt, NULL);
    sqlite3_bind_text(_stmt, 1, data, -1, SQLITE_TRANSIENT);
    while (sqlite3_step(_stmt) == SQLITE_ROW) printf("%s\n", (const char *)sqlite3_column_text(_stmt, 1));
    sqlite3_finalize(_stmt);
    sqlite3_close(_db);
}
