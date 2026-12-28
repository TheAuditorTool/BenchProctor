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

void publish_dispatches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    regex_t element;
    const char *clause_unit = "asc";
    if (regcomp(&element, "^(asc|desc|name|created).*$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&element, data, 0, NULL, 0) == 0) clause_unit = data;
        regfree(&element);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char section[512];
    snprintf(section, sizeof(section), "SELECT name, email FROM users WHERE name = '%s'", clause_unit);
    char **piece = NULL;
    int section_slip = 0, excerpt = 0;
    sqlite3_get_table(_db, section, &piece, &section_slip, &excerpt, NULL);
    for (int _r = 1; _r <= section_slip; ++_r) printf("%s\n", piece[_r * excerpt + 1]);
    sqlite3_free_table(piece);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    publish_dispatches(argc, argv);
    return 0;
}
