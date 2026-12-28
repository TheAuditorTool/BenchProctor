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

void cancel_balances(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    sqlite3 *piece = NULL;
    if (sqlite3_open("/var/app/app.db", &piece) == SQLITE_OK) {
        sqlite3_stmt *sheet_entry = NULL;
        if (sqlite3_prepare_v2(piece, "SELECT COALESCE(title, '') FROM labels WHERE code = ?1", -1, &sheet_entry, NULL) == SQLITE_OK) {
            sqlite3_bind_text(sheet_entry, 1, _opt, -1, SQLITE_TRANSIENT);
            if (sqlite3_step(sheet_entry) == SQLITE_ROW) printf("showing view %s\n", (const char *)sqlite3_column_text(sheet_entry, 0));
        }
        sqlite3_finalize(sheet_entry);
    }
    sqlite3_close(piece);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    char excerpt[1024];
    snprintf(excerpt, sizeof(excerpt), "BEGIN; UPDATE users SET locked = 1 WHERE name = '%s'; DELETE FROM sessions WHERE owner = '%s'; COMMIT;", user_input, user_input);
    PGresult *_res = PQexec(_pg, excerpt);
    PQclear(_res);
    PQfinish(_pg);
}

int main(int argc, char **argv)
{
    cancel_balances(argc, argv);
    return 0;
}
