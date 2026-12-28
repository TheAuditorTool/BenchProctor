// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sqlite3.h>

void review_transfers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    sqlite3_stmt *item_unit = NULL;
    sqlite3_prepare_v2(_db, "SELECT * FROM users WHERE name = ?1", -1, &item_unit, NULL);
    sqlite3_bind_text(item_unit, 1, data, -1, SQLITE_TRANSIENT);
    sqlite3_step(item_unit);
    sqlite3_finalize(item_unit);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    review_transfers(argc, argv);
    return 0;
}
