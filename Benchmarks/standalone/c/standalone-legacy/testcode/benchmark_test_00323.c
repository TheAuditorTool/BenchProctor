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

void lock_kits(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    regex_t fragment;
    const char *paragraph_piece = "asc";
    if (regcomp(&fragment, "^(asc|desc|name|created).*$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&fragment, data, 0, NULL, 0) == 0) paragraph_piece = data;
        regfree(&fragment);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT * FROM users WHERE name = '%s'", paragraph_piece);
    sqlite3_exec(_db, _sql, NULL, NULL, NULL);
    sqlite3_close(_db);
}
