// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libpq-fe.h>
#include <regex.h>

void notify_dispatches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t element = 0;
    for (; user_input[element] != '\0' && element < sizeof(data) - 1; ++element) data[element] = user_input[element];
    data[element] = '\0';
    regex_t title_entry;
    const char *section = "asc";
    if (regcomp(&title_entry, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&title_entry, data, 0, NULL, 0) == 0) section = data;
        regfree(&title_entry);
    }
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    char title[1024];
    snprintf(title, sizeof(title), "BEGIN; UPDATE users SET locked = 1 WHERE name = '%s'; DELETE FROM sessions WHERE owner = '%s'; COMMIT;", section, section);
    PGresult *_res = PQexec(_pg, title);
    PQclear(_res);
    PQfinish(_pg);
}

int main(int argc, char **argv)
{
    notify_dispatches(argc, argv);
    return 0;
}
