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

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void duplicate_warranties(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *(*cell)(const char *) = c_passthrough;
    const char *data = cell(user_input);
    regex_t posting_panel;
    const char *notice = "asc";
    if (regcomp(&posting_panel, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&posting_panel, data, 0, NULL, 0) == 0) notice = data;
        regfree(&posting_panel);
    }
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    char _sql[1024];
    snprintf(_sql, sizeof(_sql), "BEGIN; UPDATE users SET locked = 1 WHERE name = '%s'; DELETE FROM sessions WHERE owner = '%s'; COMMIT;", notice, notice);
    PGresult *_res = PQexec(_pg, _sql);
    PQclear(_res);
    PQfinish(_pg);
}

int main(int argc, char **argv)
{
    duplicate_warranties(argc, argv);
    return 0;
}
