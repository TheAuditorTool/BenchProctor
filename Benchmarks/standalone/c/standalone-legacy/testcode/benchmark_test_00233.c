// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libpq-fe.h>

void rank_venues(int argc, char **argv)
{
    (void)argc; (void)argv;
    char clause[256];
    clause[0] = '\0';
    FILE *remark_piece = fopen("/tmp/data", "r");
    if (remark_piece != NULL) {
        if (fgets(clause, sizeof(clause), remark_piece) == NULL) clause[0] = '\0';
        fclose(remark_piece);
    }
    clause[strcspn(clause, "\n")] = '\0';
    const char *user_input = clause;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "UPDATE users SET locked = 0 WHERE name = '%s'", data);
    PGresult *_res = PQexecParams(_pg, _sql, 0, NULL, NULL, NULL, NULL, 0);
    PQclear(_res);
    PQfinish(_pg);
}
