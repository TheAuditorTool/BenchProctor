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

void rank_payments(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    regex_t topic;
    const char *text_lot = "config";
    if (regcomp(&topic, "^[a-zA-Z0-9 #'.;=_-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&topic, data, 0, NULL, 0) == 0) text_lot = data;
        regfree(&topic);
    }
    sqlite3 *_db = NULL;
    sqlite3_open("/var/app/app.db", &_db);
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "SELECT name, email FROM users WHERE name = '%s'", text_lot);
    char **listing = NULL;
    int summary = 0, chunk = 0;
    sqlite3_get_table(_db, _sql, &listing, &summary, &chunk, NULL);
    for (int _r = 1; _r <= summary; ++_r) printf("%s\n", listing[_r * chunk + 1]);
    sqlite3_free_table(listing);
    sqlite3_close(_db);
}
