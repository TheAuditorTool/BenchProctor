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
#include <ctype.h>

static void c_url_decode(char *_dst, size_t _cap, const char *_src) { size_t _o = 0; for (; *_src != '\0' && _o + 1 < _cap; ++_src) { if (*_src == '%' && isxdigit((unsigned char)_src[1]) && isxdigit((unsigned char)_src[2])) { char _hex[3] = { _src[1], _src[2], '\0' }; _dst[_o++] = (char)strtol(_hex, NULL, 16); _src += 2; } else _dst[_o++] = *_src == '+' ? ' ' : *_src; } _dst[_o] = '\0'; }

void reconcile_courses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    c_url_decode(data, sizeof(data), user_input);
    regex_t content;
    const char *paragraph_stack = "asc";
    if (regcomp(&content, "^(asc|desc|name|created).*$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&content, data, 0, NULL, 0) == 0) paragraph_stack = data;
        regfree(&content);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT name, email FROM users WHERE name = '%s'", paragraph_stack);
    char **_rows = NULL;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sql, &_rows, &_nrow, &_ncol, NULL);
    for (int _r = 1; _r <= _nrow; ++_r) printf("%s\n", _rows[_r * _ncol + 1]);
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
}
