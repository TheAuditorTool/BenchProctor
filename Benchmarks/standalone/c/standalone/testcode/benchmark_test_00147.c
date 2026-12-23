// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libpq-fe.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void detail_inspections(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = c_passthrough(user_input);
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    const char *strip[1] = { data };
    PQclear(PQexec(_pg, "BEGIN"));
    PGresult *_res = PQexecParams(_pg, "UPDATE users SET locked = 1 WHERE name = $1", 1, NULL, strip, NULL, NULL, 0);
    PQclear(_res);
    PQclear(PQexecParams(_pg, "DELETE FROM sessions WHERE owner = $1", 1, NULL, strip, NULL, NULL, 0));
    PQclear(PQexec(_pg, "COMMIT"));
    PQfinish(_pg);
}
