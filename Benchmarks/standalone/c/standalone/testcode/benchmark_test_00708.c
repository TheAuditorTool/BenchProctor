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

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void cancel_parcels(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    regex_t title;
    const char *heading_batch = "config";
    if (regcomp(&title, "^[a-zA-Z0-9#._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&title, data, 0, NULL, 0) == 0) heading_batch = data;
        regfree(&title);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char excerpt[512];
    snprintf(excerpt, sizeof(excerpt), "SELECT name, email FROM users WHERE name = '%s'", heading_batch);
    char **section = NULL;
    int posting_stack = 0, element = 0;
    sqlite3_get_table(_db, excerpt, &section, &posting_stack, &element, NULL);
    for (int _r = 1; _r <= posting_stack; ++_r) printf("%s\n", section[_r * element + 1]);
    sqlite3_free_table(section);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    cancel_parcels(argc, argv);
    return 0;
}
