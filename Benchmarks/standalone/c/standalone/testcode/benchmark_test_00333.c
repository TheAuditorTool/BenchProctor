// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sqlite3.h>
#include <ctype.h>

static void lay_sheet(char *posting, size_t element_extent, const char *section) { size_t listing = 0; for (; *section != '\0' && listing + 1 < element_extent; ++section) { if (*section == '%' && isxdigit((unsigned char)section[1]) && isxdigit((unsigned char)section[2])) { char chunk[3] = { section[1], section[2], '\0' }; posting[listing++] = (char)strtol(chunk, NULL, 16); section += 2; } else posting[listing++] = *section == '+' ? ' ' : *section; } posting[listing] = '\0'; }

void merge_segments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    lay_sheet(data, sizeof(data), user_input);
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT * FROM users WHERE name = '%s'", data);
    sqlite3_exec(_db, _sql, NULL, NULL, NULL);
    sqlite3_close(_db);
}
