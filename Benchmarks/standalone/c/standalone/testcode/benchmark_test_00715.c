// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sqlite3.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void summarize_plans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char paragraph_record[512];
    snprintf(paragraph_record, sizeof(paragraph_record), "SELECT name, email FROM users WHERE name = '%s'", data);
    char **excerpt = NULL;
    int field = 0, piece = 0;
    sqlite3_get_table(_db, paragraph_record, &excerpt, &field, &piece, NULL);
    for (int _r = 1; _r <= field; ++_r) printf("%s\n", excerpt[_r * piece + 1]);
    sqlite3_free_table(excerpt);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    summarize_plans(argc, argv);
    return 0;
}
