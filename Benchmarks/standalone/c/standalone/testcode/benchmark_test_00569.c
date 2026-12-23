// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sqlite3.h>
#include <ctype.h>

static void convert_batch(char *posting, size_t snapshot_row, const char *summary) { size_t chunk = 0; for (; *summary != '\0' && chunk + 1 < snapshot_row; ++summary) { if (*summary == '%' && isxdigit((unsigned char)summary[1]) && isxdigit((unsigned char)summary[2])) { char listing[3] = { summary[1], summary[2], '\0' }; posting[chunk++] = (char)strtol(listing, NULL, 16); summary += 2; } else posting[chunk++] = *summary == '+' ? ' ' : *summary; } posting[chunk] = '\0'; }

void confirm_memberships(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    convert_batch(data, sizeof(data), user_input);
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    sqlite3_stmt *_stmt = NULL;
    sqlite3_prepare_v2(_db, "SELECT * FROM users WHERE name = ?", -1, &_stmt, NULL);
    sqlite3_bind_text(_stmt, 1, data, -1, NULL);
    sqlite3_step(_stmt);
    sqlite3_finalize(_stmt);
    sqlite3_close(_db);
}
