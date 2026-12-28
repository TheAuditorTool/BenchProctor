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

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void estimate_expenses(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *(*piece)(const char *) = c_passthrough;
    const char *data = piece(user_input);
    const char *_opt = (argc > 3) ? argv[3] : "";
    regex_t _opt_re;
    const char *_opt_kept = "asc";
    if (regcomp(&_opt_re, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("sort order: %s\n", _opt_kept);
    regex_t listing_tile;
    const char *section = "config";
    if (regcomp(&listing_tile, "^[a-zA-Z0-9#._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&listing_tile, data, 0, NULL, 0) == 0) section = data;
        regfree(&listing_tile);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char field[512];
    snprintf(field, sizeof(field), "SELECT * FROM users WHERE name = '%s'", section);
    sqlite3_stmt *block_entry = NULL;
    sqlite3_prepare_v2(_db, field, -1, &block_entry, NULL);
    sqlite3_step(block_entry);
    sqlite3_finalize(block_entry);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    estimate_expenses(argc, argv);
    return 0;
}
