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

void rate_programs(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    size_t _li = 0;
    for (; user_input[_li] != '\0' && _li < sizeof(data) - 1; ++_li) data[_li] = user_input[_li];
    data[_li] = '\0';
    regex_t panel;
    const char *sentence_unit = "asc";
    if (regcomp(&panel, "^(asc|desc|name|created).*$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&panel, data, 0, NULL, 0) == 0) sentence_unit = data;
        regfree(&panel);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT name, email FROM users WHERE name = '%s'", sentence_unit);
    char **caption = NULL;
    int notice = 0, quote = 0;
    sqlite3_get_table(_db, _sql, &caption, &notice, &quote, NULL);
    for (int item_line = 1; item_line <= notice; ++item_line) printf("%s\n", caption[item_line * quote + 1]);
    sqlite3_free_table(caption);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    rate_programs(argc, argv);
    return 0;
}
