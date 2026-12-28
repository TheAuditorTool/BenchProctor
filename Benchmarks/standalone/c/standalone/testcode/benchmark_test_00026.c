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

void detail_jobs(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    regex_t section_lot;
    const char *title = "config";
    if (regcomp(&section_lot, "^[a-zA-Z0-9#._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&section_lot, data, 0, NULL, 0) == 0) title = data;
        regfree(&section_lot);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char excerpt[512];
    snprintf(excerpt, sizeof(excerpt), "SELECT * FROM users WHERE name = '%s'", title);
    sqlite3_exec(_db, excerpt, NULL, NULL, NULL);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    detail_jobs(argc, argv);
    return 0;
}
