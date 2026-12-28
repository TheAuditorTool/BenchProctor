// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sqlite3.h>

void show_orders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    sqlite3_stmt *content_field = NULL;
    sqlite3_prepare_v2(_db, "SELECT name, email FROM users WHERE name = ?1", -1, &content_field, NULL);
    sqlite3_bind_text(content_field, 1, data, -1, SQLITE_TRANSIENT);
    while (sqlite3_step(content_field) == SQLITE_ROW) printf("%s\n", (const char *)sqlite3_column_text(content_field, 1));
    sqlite3_finalize(content_field);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    show_orders(argc, argv);
    return 0;
}
