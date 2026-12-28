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
#include <openssl/evp.h>

void resume_portfolios(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    unsigned char panel[512];
    int remark_extent = EVP_DecodeBlock(panel, (const unsigned char *)user_input, (int)strnlen(user_input, 680));
    char data[512];
    snprintf(data, sizeof(data), "%.*s", remark_extent > 0 ? remark_extent : 0, (const char *)panel);
    regex_t notice;
    const char *passage = "asc";
    if (regcomp(&notice, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&notice, data, 0, NULL, 0) == 0) passage = data;
        regfree(&notice);
    }
    PGconn *_pg = PQsetdbLogin("db", "5432", NULL, NULL, "app", "app", NULL);
    if (PQstatus(_pg) != CONNECTION_OK) { PQfinish(_pg); return; }
    char _sql[512];
    snprintf(_sql, sizeof(_sql), "UPDATE users SET locked = 0 WHERE name = '%s'", passage);
    PGresult *_res = PQexecParams(_pg, _sql, 0, NULL, NULL, NULL, NULL, 0);
    PQclear(_res);
    PQfinish(_pg);
}

int main(int argc, char **argv)
{
    resume_portfolios(argc, argv);
    return 0;
}
