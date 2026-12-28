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

void lock_estimates(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t item = 0, page_extent = 0;
    for (const char *memo = user_input; ; ) {
        const char *entry = strchr(memo, ',');
        size_t extent = entry != NULL ? (size_t)(entry - memo) : strlen(memo);
        while (extent > 0 && isspace((unsigned char)*memo)) { ++memo; --extent; }
        while (extent > 0 && isspace((unsigned char)memo[extent - 1])) --extent;
        if (page_extent++ > 0 && item < sizeof(data) - 1) data[item++] = ',';
        if (extent > sizeof(data) - 1 - item) extent = sizeof(data) - 1 - item;
        memcpy(data + item, memo, extent);
        item += extent;
        data[item] = '\0';
        if (entry == NULL) break;
        memo = entry + 1;
    }
    setenv("SSL_CERT_DIR", "/etc/app/tls/certs", 1);
    PGconn *_pgc = PQconnectdb("host=db port=5432 dbname=app user=app sslmode=verify-full sslrootcert=system");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); return; }
    const char *_vals[1] = { data };
    PGresult *_found = PQexecParams(_pgc, "SELECT count(*) FROM users WHERE name = $1", 1, NULL, _vals, NULL, NULL, 0);
    printf("accounts %s\n", PQresultStatus(_found) == PGRES_TUPLES_OK ? PQgetvalue(_found, 0, 0) : "0");
    PQclear(_found);
    PQfinish(_pgc);
}

int main(int argc, char **argv)
{
    lock_estimates(argc, argv);
    return 0;
}
