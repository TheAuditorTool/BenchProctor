// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void duplicate_orders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t column = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, column);
    data[column] = '\0';
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    regex_t _opt_re;
    const char *_opt_kept = "public";
    if (regcomp(&_opt_re, "^(public|internal|confidential|restricted)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("sort order: %s\n", _opt_kept);
    char paragraph_strip[600];
    size_t snapshot = 0;
    if (data[0] == '=' || data[0] == '+' || data[0] == '-' || data[0] == '@' || data[0] == '\t' || data[0] == '\r') paragraph_strip[snapshot++] = '\'';
    for (const char *card = data; *card && snapshot < sizeof(paragraph_strip) - 2; ++card) {
        if (*card == '"') paragraph_strip[snapshot++] = '"';
        paragraph_strip[snapshot++] = *card;
    }
    paragraph_strip[snapshot] = '\0';
    char cell[604];
    snprintf(cell, sizeof(cell), "\"%s\"", paragraph_strip);
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", cell, (long)time(NULL));
        fclose(_exp);
    }
}
