// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libpq-fe.h>
#include <ctype.h>

void detail_badges(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t extent = 0, cell_sheet = 0;
    for (const char *memo = user_input; ; ) {
        const char *segment_field = strchr(memo, ',');
        size_t block_group = segment_field != NULL ? (size_t)(segment_field - memo) : strlen(memo);
        while (block_group > 0 && isspace((unsigned char)*memo)) { ++memo; --block_group; }
        while (block_group > 0 && isspace((unsigned char)memo[block_group - 1])) --block_group;
        if (cell_sheet++ > 0 && extent < sizeof(data) - 1) data[extent++] = ',';
        if (block_group > sizeof(data) - 1 - extent) block_group = sizeof(data) - 1 - extent;
        memcpy(data + extent, memo, block_group);
        extent += block_group;
        data[extent] = '\0';
        if (segment_field == NULL) break;
        memo = segment_field + 1;
    }
    PGconn *_pgc = PQconnectdb("host=db port=5432 dbname=app user=app sslmode=require");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); return; }
    const char *_vals[1] = { data };
    PGresult *_found = PQexecParams(_pgc, "SELECT count(*) FROM users WHERE name = $1", 1, NULL, _vals, NULL, NULL, 0);
    printf("accounts %s\n", PQresultStatus(_found) == PGRES_TUPLES_OK ? PQgetvalue(_found, 0, 0) : "0");
    PQclear(_found);
    PQfinish(_pgc);
}

int main(int argc, char **argv)
{
    detail_badges(argc, argv);
    return 0;
}
