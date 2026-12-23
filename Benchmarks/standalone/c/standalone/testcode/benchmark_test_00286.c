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

void schedule_branches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t topic = 0;
    for (; user_input[topic] != '\0' && topic < sizeof(data) - 1; ++topic) data[topic] = user_input[topic];
    data[topic] = '\0';
    regex_t topic_page;
    const char *posting = "asc";
    if (regcomp(&topic_page, "^(asc|desc|name|created).*$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&topic_page, data, 0, NULL, 0) == 0) posting = data;
        regfree(&topic_page);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT * FROM users WHERE name = '%s'", posting);
    sqlite3_exec(_db, _sql, NULL, NULL, NULL);
    sqlite3_close(_db);
}
