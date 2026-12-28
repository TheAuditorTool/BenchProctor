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

void settle_prices(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *snapshot = data; *snapshot; ++snapshot) if (*snapshot == '\t') *snapshot = ' ';
    regex_t summary_entry;
    const char *passage = "config";
    if (regcomp(&summary_entry, "^[a-zA-Z0-9#._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&summary_entry, data, 0, NULL, 0) == 0) passage = data;
        regfree(&summary_entry);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT name, email FROM users WHERE name = '%s'", passage);
    char **quote = NULL;
    int extent_row = 0, strip_line = 0;
    sqlite3_get_table(_db, _sql, &quote, &extent_row, &strip_line, NULL);
    for (int snapshot = 1; snapshot <= extent_row; ++snapshot) printf("%s\n", quote[snapshot * strip_line + 1]);
    sqlite3_free_table(quote);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    settle_prices(argc, argv);
    return 0;
}
