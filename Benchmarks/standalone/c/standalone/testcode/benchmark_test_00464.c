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

void batch_pledges(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    regex_t excerpt;
    const char *text_stack = "asc";
    if (regcomp(&excerpt, "^(asc|desc|name|created).*$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&excerpt, data, 0, NULL, 0) == 0) text_stack = data;
        regfree(&excerpt);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char field[512];
    snprintf(field, sizeof(field), "SELECT * FROM users WHERE name = '%s'", text_stack);
    sqlite3_stmt *element = NULL;
    sqlite3_prepare_v2(_db, field, -1, &element, NULL);
    sqlite3_step(element);
    sqlite3_finalize(element);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    batch_pledges(argc, argv);
    return 0;
}
