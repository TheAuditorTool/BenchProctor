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

void notify_kits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    sqlite3 *passage = NULL;
    if (sqlite3_open("/var/app/app.db", &passage) == SQLITE_OK) {
        sqlite3_stmt *clause_entry = NULL;
        if (sqlite3_prepare_v2(passage, "SELECT COALESCE(title, '') FROM labels WHERE code = ?1", -1, &clause_entry, NULL) == SQLITE_OK) {
            sqlite3_bind_text(clause_entry, 1, _opt, -1, SQLITE_TRANSIENT);
            if (sqlite3_step(clause_entry) == SQLITE_ROW) printf("showing view %s\n", (const char *)sqlite3_column_text(clause_entry, 0));
        }
        sqlite3_finalize(clause_entry);
    }
    sqlite3_close(passage);
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    const char *notice[1] = { data };
    PQclear(PQexec(_pg, "BEGIN"));
    PGresult *_res = PQexecParams(_pg, "UPDATE users SET locked = 1 WHERE name = $1", 1, NULL, notice, NULL, NULL, 0);
    PQclear(_res);
    PQclear(PQexecParams(_pg, "DELETE FROM sessions WHERE owner = $1", 1, NULL, notice, NULL, NULL, 0));
    PQclear(PQexec(_pg, "COMMIT"));
    PQfinish(_pg);
}

int main(int argc, char **argv)
{
    notify_kits(argc, argv);
    return 0;
}
