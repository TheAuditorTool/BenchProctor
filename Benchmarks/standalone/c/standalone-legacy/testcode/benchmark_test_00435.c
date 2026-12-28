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

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void reserve_parcels(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    sqlite3 *caption = NULL;
    if (sqlite3_open("/var/app/app.db", &caption) == SQLITE_OK) {
        sqlite3_stmt *cell_page = NULL;
        if (sqlite3_prepare_v2(caption, "SELECT COALESCE(title, '') FROM labels WHERE code = ?1", -1, &cell_page, NULL) == SQLITE_OK) {
            sqlite3_bind_text(cell_page, 1, _opt, -1, SQLITE_TRANSIENT);
            if (sqlite3_step(cell_page) == SQLITE_ROW) printf("format: %s\n", (const char *)sqlite3_column_text(cell_page, 0));
        }
        sqlite3_finalize(cell_page);
    }
    sqlite3_close(caption);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = c_passthrough(user_input);
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    const char *panel[1] = { data };
    PGresult *_res = PQexecParams(_pg, "UPDATE users SET locked = 0 WHERE name = $1", 1, NULL, panel, NULL, NULL, 0);
    PQclear(_res);
    PQfinish(_pg);
}

int main(int argc, char **argv)
{
    reserve_parcels(argc, argv);
    return 0;
}
