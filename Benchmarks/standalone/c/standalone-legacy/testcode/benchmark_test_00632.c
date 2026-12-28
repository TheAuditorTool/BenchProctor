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

struct journal_field { const char *caption; };
static const char *present_piece(const struct journal_field *cell_stack) { const char *quote = cell_stack->caption; while (*quote == ' ') quote++; return quote; }

void notify_trainings(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    struct journal_field notice = { user_input };
    const char *data = present_piece(&notice);
    regex_t cell;
    const char *paragraph_piece = "asc";
    if (regcomp(&cell, "^(asc|desc|name|created).*$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&cell, data, 0, NULL, 0) == 0) paragraph_piece = data;
        regfree(&cell);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT * FROM users WHERE name = '%s'", paragraph_piece);
    sqlite3_stmt *_stmt = NULL;
    sqlite3_prepare_v2(_db, _sql, -1, &_stmt, NULL);
    sqlite3_step(_stmt);
    sqlite3_finalize(_stmt);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    notify_trainings(argc, argv);
    return 0;
}
