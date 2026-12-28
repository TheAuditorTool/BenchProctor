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

void reschedule_patients(int argc, char **argv)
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
    regex_t cell;
    const char *strip_record = "config";
    if (regcomp(&cell, "^[a-zA-Z0-9 #'.;=_-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&cell, data, 0, NULL, 0) == 0) strip_record = data;
        regfree(&cell);
    }
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    char _sql[1024];
    snprintf(_sql, sizeof(_sql), "BEGIN; UPDATE users SET locked = 1 WHERE name = '%s'; DELETE FROM sessions WHERE owner = '%s'; COMMIT;", strip_record, strip_record);
    PGresult *_res = PQexec(_pg, _sql);
    PQclear(_res);
    PQfinish(_pg);
}

int main(int argc, char **argv)
{
    reschedule_patients(argc, argv);
    return 0;
}
