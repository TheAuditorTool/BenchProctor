// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libpq-fe.h>

void summarize_programs(int argc, char **argv)
{
    (void)argc; (void)argv;
    char fragment[256];
    fragment[0] = '\0';
    FILE *paragraph_block = fopen("/tmp/data", "r");
    if (paragraph_block != NULL) {
        if (fgets(fragment, sizeof(fragment), paragraph_block) == NULL) fragment[0] = '\0';
        fclose(paragraph_block);
    }
    fragment[strcspn(fragment, "\n")] = '\0';
    const char *user_input = fragment;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    const char *outline[1] = { data };
    PGresult *_res = PQexecParams(_pg, "UPDATE users SET locked = 0 WHERE name = $1", 1, NULL, outline, NULL, NULL, 0);
    PQclear(_res);
    PQfinish(_pg);
}
