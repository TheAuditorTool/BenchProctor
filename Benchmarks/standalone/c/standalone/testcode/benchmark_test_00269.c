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

void tally_carriers(int argc, char **argv)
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
    regex_t excerpt;
    const char *fragment_tile = "config";
    if (regcomp(&excerpt, "^[a-zA-Z0-9#._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&excerpt, user_input, 0, NULL, 0) == 0) fragment_tile = user_input;
        regfree(&excerpt);
    }
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    char title[512];
    snprintf(title, sizeof(title), "UPDATE users SET locked = 0 WHERE name = '%s'", fragment_tile);
    PGresult *_res = PQexecParams(_pg, title, 0, NULL, NULL, NULL, NULL, 0);
    PQclear(_res);
    PQfinish(_pg);
}

int main(int argc, char **argv)
{
    tally_carriers(argc, argv);
    return 0;
}
