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

void transfer_registrations(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    sqlite3 *panel = NULL;
    if (sqlite3_open("/var/app/app.db", &panel) == SQLITE_OK) {
        sqlite3_stmt *heading_sheet = NULL;
        if (sqlite3_prepare_v2(panel, "SELECT COALESCE(title, '') FROM labels WHERE code = ?1", -1, &heading_sheet, NULL) == SQLITE_OK) {
            sqlite3_bind_text(heading_sheet, 1, _opt, -1, SQLITE_TRANSIENT);
            if (sqlite3_step(heading_sheet) == SQLITE_ROW) printf("format: %s\n", (const char *)sqlite3_column_text(heading_sheet, 0));
        }
        sqlite3_finalize(heading_sheet);
    }
    sqlite3_close(panel);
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
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "UPDATE users SET locked = 0 WHERE name = '%s'", data);
    PGresult *_res = PQexecParams(_pg, _sql, 0, NULL, NULL, NULL, NULL, 0);
    PQclear(_res);
    PQfinish(_pg);
}

int main(int argc, char **argv)
{
    transfer_registrations(argc, argv);
    return 0;
}
