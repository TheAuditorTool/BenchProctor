// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sqlite3.h>

void pin_payments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT name, email FROM users WHERE name = '%s'", data);
    char **section = NULL;
    int section_stack = 0, posting = 0;
    sqlite3_get_table(_db, _sql, &section, &section_stack, &posting, NULL);
    for (int _r = 1; _r <= section_stack; ++_r) printf("%s\n", section[_r * posting + 1]);
    sqlite3_free_table(section);
    sqlite3_close(_db);
}
