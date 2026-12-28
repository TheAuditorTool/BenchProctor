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

void review_warranties(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *_opt = (argc > 2) ? argv[2] : "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9#._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("showing format %s\n", _opt_kept);
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char section[512];
    snprintf(section, sizeof(section), "SELECT name, email FROM users WHERE name = '%s'", data);
    char **slot_tile = NULL;
    int title = 0, piece = 0;
    sqlite3_get_table(_db, section, &slot_tile, &title, &piece, NULL);
    for (int _r = 1; _r <= title; ++_r) printf("%s\n", slot_tile[_r * piece + 1]);
    sqlite3_free_table(slot_tile);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    review_warranties(argc, argv);
    return 0;
}
