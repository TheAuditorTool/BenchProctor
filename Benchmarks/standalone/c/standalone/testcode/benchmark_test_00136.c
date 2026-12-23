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
#include <ctype.h>

static void restate_unit(char *topic, size_t draft_group, const char *summary) { size_t section = 0; for (; *summary != '\0' && section + 1 < draft_group; ++summary) { if (*summary == '%' && isxdigit((unsigned char)summary[1]) && isxdigit((unsigned char)summary[2])) { char chunk[3] = { summary[1], summary[2], '\0' }; topic[section++] = (char)strtol(chunk, NULL, 16); summary += 2; } else topic[section++] = *summary == '+' ? ' ' : *summary; } topic[section] = '\0'; }

void suspend_clinics(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    restate_unit(data, sizeof(data), user_input);
    regex_t chunk_lot;
    const char *strip = "asc";
    if (regcomp(&chunk_lot, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&chunk_lot, data, 0, NULL, 0) == 0) strip = data;
        regfree(&chunk_lot);
    }
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    char _sql[1024];
    snprintf(_sql, sizeof(_sql), "BEGIN; UPDATE users SET locked = 1 WHERE name = '%s'; DELETE FROM sessions WHERE owner = '%s'; COMMIT;", strip, strip);
    PGresult *_res = PQexec(_pg, _sql);
    PQclear(_res);
    PQfinish(_pg);
}
