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

void activate_warranties(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    regex_t summary;
    const char *entry_sheet = "asc";
    if (regcomp(&summary, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&summary, data, 0, NULL, 0) == 0) entry_sheet = data;
        regfree(&summary);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT name, email FROM users WHERE name = '%s'", entry_sheet);
    char **posting = NULL;
    int topic = 0, strip = 0;
    sqlite3_get_table(_db, _sql, &posting, &topic, &strip, NULL);
    for (int _r = 1; _r <= topic; ++_r) printf("%s\n", posting[_r * strip + 1]);
    sqlite3_free_table(posting);
    sqlite3_close(_db);
}
