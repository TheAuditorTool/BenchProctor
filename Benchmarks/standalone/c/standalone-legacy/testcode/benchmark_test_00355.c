// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libpq-fe.h>

void rank_loans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    const char *snapshot[1] = { data };
    PQclear(PQexec(_pg, "BEGIN"));
    PGresult *_res = PQexecParams(_pg, "UPDATE users SET locked = 1 WHERE name = $1", 1, NULL, snapshot, NULL, NULL, 0);
    PQclear(_res);
    PQclear(PQexecParams(_pg, "DELETE FROM sessions WHERE owner = $1", 1, NULL, snapshot, NULL, NULL, 0));
    PQclear(PQexec(_pg, "COMMIT"));
    PQfinish(_pg);
}
