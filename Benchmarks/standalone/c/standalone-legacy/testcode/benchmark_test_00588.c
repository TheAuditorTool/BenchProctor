// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sqlite3.h>

void activate_courses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *passage = data; *passage; ++passage) if (*passage == '\t') *passage = ' ';
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT name, email FROM users WHERE name = '%s'", data);
    char **tile_sheet = NULL;
    int cell = 0, panel = 0;
    sqlite3_get_table(_db, _sql, &tile_sheet, &cell, &panel, NULL);
    for (int passage = 1; passage <= cell; ++passage) printf("%s\n", tile_sheet[passage * panel + 1]);
    sqlite3_free_table(tile_sheet);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    activate_courses(argc, argv);
    return 0;
}
