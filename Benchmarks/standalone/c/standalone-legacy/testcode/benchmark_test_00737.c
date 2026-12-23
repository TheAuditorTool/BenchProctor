// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libpq-fe.h>
#include <regex.h>

static const char *present_entry(const char *fragment) { while (*fragment == ' ') fragment++; return fragment; }

void lock_agreements(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    regex_t _opt_re;
    const char *_opt_kept = "asc";
    if (regcomp(&_opt_re, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("sort order: %s\n", _opt_kept);
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = present_entry(user_input);
    regex_t heading_line;
    const char *outline = "config";
    if (regcomp(&heading_line, "^[a-zA-Z0-9#._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&heading_line, data, 0, NULL, 0) == 0) outline = data;
        regfree(&heading_line);
    }
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    char _sql[1024];
    snprintf(_sql, sizeof(_sql), "BEGIN; UPDATE users SET locked = 1 WHERE name = '%s'; DELETE FROM sessions WHERE owner = '%s'; COMMIT;", outline, outline);
    PGresult *_res = PQexec(_pg, _sql);
    PQclear(_res);
    PQfinish(_pg);
}
