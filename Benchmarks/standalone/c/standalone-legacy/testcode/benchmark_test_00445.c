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

void rank_payments(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    regex_t _opt_re;
    const char *_opt_kept = "asc";
    if (regcomp(&_opt_re, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("sort order: %s\n", _opt_kept);
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    regex_t passage;
    const char *row_unit = "asc";
    if (regcomp(&passage, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&passage, data, 0, NULL, 0) == 0) row_unit = data;
        regfree(&passage);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT * FROM users WHERE name = '%s'", row_unit);
    sqlite3_exec(_db, _sql, NULL, NULL, NULL);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    rank_payments(argc, argv);
    return 0;
}
