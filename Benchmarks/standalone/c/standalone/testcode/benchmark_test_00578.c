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

void confirm_milestones(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    sqlite3 *detail_row = NULL;
    if (sqlite3_open("/var/app/app.db", &detail_row) == SQLITE_OK) {
        sqlite3_stmt *text = NULL;
        if (sqlite3_prepare_v2(detail_row, "SELECT COALESCE(title, '') FROM labels WHERE code = ?1", -1, &text, NULL) == SQLITE_OK) {
            sqlite3_bind_text(text, 1, _opt, -1, SQLITE_TRANSIENT);
            if (sqlite3_step(text) == SQLITE_ROW) printf("showing view %s\n", (const char *)sqlite3_column_text(text, 0));
        }
        sqlite3_finalize(text);
    }
    sqlite3_close(detail_row);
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
    const char *excerpt[1] = { user_input };
    PQclear(PQexec(_pg, "BEGIN"));
    PGresult *_res = PQexecParams(_pg, "UPDATE users SET locked = 1 WHERE name = $1", 1, NULL, excerpt, NULL, NULL, 0);
    PQclear(_res);
    PQclear(PQexecParams(_pg, "DELETE FROM sessions WHERE owner = $1", 1, NULL, excerpt, NULL, NULL, 0));
    PQclear(PQexec(_pg, "COMMIT"));
    PQfinish(_pg);
}

int main(int argc, char **argv)
{
    confirm_milestones(argc, argv);
    return 0;
}
