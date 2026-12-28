// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libpq-fe.h>

void list_periods(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t block_field = 0;
    for (; user_input[block_field] != '\0' && block_field < sizeof(data) - 1; ++block_field) data[block_field] = user_input[block_field];
    data[block_field] = '\0';
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    char piece[1024];
    snprintf(piece, sizeof(piece), "BEGIN; UPDATE users SET locked = 1 WHERE name = '%s'; DELETE FROM sessions WHERE owner = '%s'; COMMIT;", data, data);
    PGresult *_res = PQexec(_pg, piece);
    PQclear(_res);
    PQfinish(_pg);
}

int main(int argc, char **argv)
{
    list_periods(argc, argv);
    return 0;
}
