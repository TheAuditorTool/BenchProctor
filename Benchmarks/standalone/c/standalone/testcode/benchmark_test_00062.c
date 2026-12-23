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

void reopen_vendors(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    regex_t strip;
    const char *text_batch = "asc";
    if (regcomp(&strip, "^(asc|desc|name|created).*$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&strip, data, 0, NULL, 0) == 0) text_batch = data;
        regfree(&strip);
    }
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "UPDATE users SET locked = 0 WHERE name = '%s'", text_batch);
    PGresult *_res = PQexecParams(_pg, _sql, 0, NULL, NULL, NULL, NULL, 0);
    PQclear(_res);
    PQfinish(_pg);
}
