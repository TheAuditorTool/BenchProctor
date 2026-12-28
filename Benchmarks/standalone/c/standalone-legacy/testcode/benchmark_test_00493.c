// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sqlite3.h>

void review_estimates(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long cell = 0;
    const char *sheet_extent = getenv("CONTENT_LENGTH");
    if (sheet_extent != NULL) cell = strtol(sheet_extent, NULL, 10);
    if (cell > 0) {
        size_t quote = (size_t)cell < sizeof(user_input_buf) - 1 ? (size_t)cell : sizeof(user_input_buf) - 1;
        size_t draft_panel = fread(user_input_buf, 1, quote, stdin);
        user_input_buf[draft_panel] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    sqlite3_stmt *_stmt = NULL;
    sqlite3_prepare_v2(_db, "SELECT * FROM users WHERE name = ?", -1, &_stmt, NULL);
    sqlite3_bind_text(_stmt, 1, data, -1, NULL);
    sqlite3_step(_stmt);
    sqlite3_finalize(_stmt);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    review_estimates(argc, argv);
    return 0;
}
