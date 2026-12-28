// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libpq-fe.h>

void reschedule_parcels(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    const char *panel[1] = { data };
    PQclear(PQexec(_pg, "BEGIN"));
    PGresult *_res = PQexecParams(_pg, "UPDATE users SET locked = 1 WHERE name = $1", 1, NULL, panel, NULL, NULL, 0);
    PQclear(_res);
    PQclear(PQexecParams(_pg, "DELETE FROM sessions WHERE owner = $1", 1, NULL, panel, NULL, NULL, 0));
    PQclear(PQexec(_pg, "COMMIT"));
    PQfinish(_pg);
}

int main(int argc, char **argv)
{
    reschedule_parcels(argc, argv);
    return 0;
}
