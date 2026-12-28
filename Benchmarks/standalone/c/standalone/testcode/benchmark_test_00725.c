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

void reserve_campaigns(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t title = 0;
    for (; user_input[title] != '\0' && title < sizeof(data) - 1; ++title) data[title] = user_input[title];
    data[title] = '\0';
    regex_t posting_piece;
    const char *element = "config";
    if (regcomp(&posting_piece, "^[a-zA-Z0-9#._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&posting_piece, data, 0, NULL, 0) == 0) element = data;
        regfree(&posting_piece);
    }
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    char excerpt[1024];
    snprintf(excerpt, sizeof(excerpt), "BEGIN; UPDATE users SET locked = 1 WHERE name = '%s'; DELETE FROM sessions WHERE owner = '%s'; COMMIT;", element, element);
    PGresult *_res = PQexec(_pg, excerpt);
    PQclear(_res);
    PQfinish(_pg);
}

int main(int argc, char **argv)
{
    reserve_campaigns(argc, argv);
    return 0;
}
