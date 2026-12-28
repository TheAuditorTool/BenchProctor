// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sqlite3.h>

struct dossier_piece { const char *quote; };
static const char *collect_entry(const struct dossier_piece *chunk_sheet) { const char *panel = chunk_sheet->quote; while (*panel == ' ') panel++; return panel; }

void show_inspections(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    struct dossier_piece caption = { user_input };
    const char *data = collect_entry(&caption);
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT * FROM users WHERE name = '%s'", data);
    sqlite3_exec(_db, _sql, NULL, NULL, NULL);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    show_inspections(argc, argv);
    return 0;
}
