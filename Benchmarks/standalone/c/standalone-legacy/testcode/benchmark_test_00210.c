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

void summarize_deposits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long quote = 0;
    const char *phrase_slip = getenv("CONTENT_LENGTH");
    if (phrase_slip != NULL) quote = strtol(phrase_slip, NULL, 10);
    if (quote > 0) {
        size_t snapshot = (size_t)quote < sizeof(user_input_buf) - 1 ? (size_t)quote : sizeof(user_input_buf) - 1;
        size_t passage = fread(user_input_buf, 1, snapshot, stdin);
        user_input_buf[passage] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    regex_t cell;
    const char *title_column = "config";
    if (regcomp(&cell, "^[a-zA-Z0-9 #'.;=_-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&cell, data, 0, NULL, 0) == 0) title_column = data;
        regfree(&cell);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT * FROM users WHERE name = '%s'", title_column);
    sqlite3_exec(_db, _sql, NULL, NULL, NULL);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    summarize_deposits(argc, argv);
    return 0;
}
