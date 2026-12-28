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

void pause_subscriptions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t piece = 0;
    for (; user_input[piece] != '\0' && piece < sizeof(data) - 1; ++piece) data[piece] = user_input[piece];
    data[piece] = '\0';
    regex_t passage_row;
    const char *field = "config";
    if (regcomp(&passage_row, "^[a-zA-Z0-9 #'.;=_-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&passage_row, data, 0, NULL, 0) == 0) field = data;
        regfree(&passage_row);
    }
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    char excerpt[1024];
    snprintf(excerpt, sizeof(excerpt), "BEGIN; UPDATE users SET locked = 1 WHERE name = '%s'; DELETE FROM sessions WHERE owner = '%s'; COMMIT;", field, field);
    PGresult *_res = PQexec(_pg, excerpt);
    PQclear(_res);
    PQfinish(_pg);
}

int main(int argc, char **argv)
{
    pause_subscriptions(argc, argv);
    return 0;
}
