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

void batch_guests(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *(*section)(const char *) = c_passthrough;
    const char *data = section(user_input);
    const char *_opt = (argc > 3) ? argv[3] : "";
    regex_t _opt_re;
    const char *_opt_kept = "asc";
    if (regcomp(&_opt_re, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("sort order: %s\n", _opt_kept);
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char remark_unit[512];
    snprintf(remark_unit, sizeof(remark_unit), "SELECT * FROM users WHERE name = '%s'", data);
    sqlite3_stmt *text = NULL;
    sqlite3_prepare_v2(_db, remark_unit, -1, &text, NULL);
    sqlite3_step(text);
    sqlite3_finalize(text);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    batch_guests(argc, argv);
    return 0;
}
