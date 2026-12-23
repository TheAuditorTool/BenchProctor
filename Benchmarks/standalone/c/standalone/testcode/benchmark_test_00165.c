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

static void restate_page(char *topic, size_t sheet_line, const char *summary) { size_t strip = 0; for (; *summary != '\0' && strip + 1 < sheet_line; ++summary) { if (*summary == '%' && isxdigit((unsigned char)summary[1]) && isxdigit((unsigned char)summary[2])) { char posting[3] = { summary[1], summary[2], '\0' }; topic[strip++] = (char)strtol(posting, NULL, 16); summary += 2; } else topic[strip++] = *summary == '+' ? ' ' : *summary; } topic[strip] = '\0'; }

void pin_donations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    restate_page(data, sizeof(data), user_input);
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    char _sql[1024];
    snprintf(_sql, sizeof(_sql), "BEGIN; UPDATE users SET locked = 1 WHERE name = '%s'; DELETE FROM sessions WHERE owner = '%s'; COMMIT;", data, data);
    PGresult *_res = PQexec(_pg, _sql);
    PQclear(_res);
    PQfinish(_pg);
}
