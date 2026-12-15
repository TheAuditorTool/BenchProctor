// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libpq-fe.h>

void submit_trips(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long _clen = 0;
    const char *_cl = getenv("CONTENT_LENGTH");
    if (_cl != NULL) _clen = strtol(_cl, NULL, 10);
    if (_clen > 0) {
        size_t _rn = (size_t)_clen < sizeof(user_input_buf) - 1 ? (size_t)_clen : sizeof(user_input_buf) - 1;
        size_t _got = fread(user_input_buf, 1, _rn, stdin);
        user_input_buf[_got] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    PGconn *_pgc = PQconnectdb("host=db port=5432 dbname=app user=app sslmode=require");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); return; }
    const char *_vals[1] = { data };
    PGresult *_found = PQexecParams(_pgc, "SELECT count(*) FROM users WHERE name = $1", 1, NULL, _vals, NULL, NULL, 0);
    printf("accounts %s\n", PQresultStatus(_found) == PGRES_TUPLES_OK ? PQgetvalue(_found, 0, 0) : "0");
    PQclear(_found);
    PQfinish(_pgc);
}
