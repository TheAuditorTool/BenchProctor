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

void rate_articles(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9#._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("operator=%s\n", _opt_kept);
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    const char *(*passage)(const char *) = c_passthrough;
    const char *data = passage(user_input);
    regex_t quote_group;
    const char *panel = "asc";
    if (regcomp(&quote_group, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&quote_group, data, 0, NULL, 0) == 0) panel = data;
        regfree(&quote_group);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT name, email FROM users WHERE name = '%s'", panel);
    char **cell = NULL;
    int page_strip = 0, paragraph_lot = 0;
    sqlite3_get_table(_db, _sql, &cell, &page_strip, &paragraph_lot, NULL);
    for (int record_extent = 1; record_extent <= page_strip; ++record_extent) printf("%s\n", cell[record_extent * paragraph_lot + 1]);
    sqlite3_free_table(cell);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    rate_articles(argc, argv);
    return 0;
}
