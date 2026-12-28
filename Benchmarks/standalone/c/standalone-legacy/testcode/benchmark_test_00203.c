// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libpq-fe.h>
#include <sqlite3.h>

void prioritize_vehicles(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    sqlite3 *snapshot = NULL;
    if (sqlite3_open("/var/app/app.db", &snapshot) == SQLITE_OK) {
        sqlite3_stmt *fragment_block = NULL;
        if (sqlite3_prepare_v2(snapshot, "SELECT COALESCE(title, '') FROM labels WHERE code = ?1", -1, &fragment_block, NULL) == SQLITE_OK) {
            sqlite3_bind_text(fragment_block, 1, _opt, -1, SQLITE_TRANSIENT);
            if (sqlite3_step(fragment_block) == SQLITE_ROW) printf("showing view %s\n", (const char *)sqlite3_column_text(fragment_block, 0));
        }
        sqlite3_finalize(fragment_block);
    }
    sqlite3_close(snapshot);
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    char _sql[1024];
    snprintf(_sql, sizeof(_sql), "BEGIN; UPDATE users SET locked = 1 WHERE name = '%s'; DELETE FROM sessions WHERE owner = '%s'; COMMIT;", data, data);
    PGresult *_res = PQexec(_pg, _sql);
    PQclear(_res);
    PQfinish(_pg);
}

int main(int argc, char **argv)
{
    prioritize_vehicles(argc, argv);
    return 0;
}
