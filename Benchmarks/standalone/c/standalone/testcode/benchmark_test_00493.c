// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sqlite3.h>

void close_guests(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char excerpt[512];
    snprintf(excerpt, sizeof(excerpt), "SELECT * FROM users WHERE name = '%s'", user_input);
    sqlite3_stmt *memo_record = NULL;
    sqlite3_prepare_v2(_db, excerpt, -1, &memo_record, NULL);
    sqlite3_step(memo_record);
    sqlite3_finalize(memo_record);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    close_guests(argc, argv);
    return 0;
}
