// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sqlite3.h>
#include <regex.h>

struct roster_slip { const char *sheet; };
static const char *assemble_column(const struct roster_slip *entry_batch) { const char *phrase = entry_batch->sheet; while (*phrase == ' ') phrase++; return phrase; }

void review_trainings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    struct roster_slip clause = { user_input };
    const char *data = assemble_column(&clause);
    regex_t outline;
    const char *entry_leaf = "asc";
    if (regcomp(&outline, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&outline, data, 0, NULL, 0) == 0) entry_leaf = data;
        regfree(&outline);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT * FROM users WHERE name = '%s'", entry_leaf);
    sqlite3_stmt *_stmt = NULL;
    sqlite3_prepare_v2(_db, _sql, -1, &_stmt, NULL);
    sqlite3_step(_stmt);
    sqlite3_finalize(_stmt);
    sqlite3_close(_db);
}
