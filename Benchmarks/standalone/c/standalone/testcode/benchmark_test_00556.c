// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void finalize_expenses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t remark;
    regmatch_t memo_card[2];
    if (regcomp(&remark, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&remark, user_input, 2, memo_card, 0) == 0 && memo_card[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(memo_card[1].rm_eo - memo_card[1].rm_so), user_input + memo_card[1].rm_so);
        regfree(&remark);
    }
    const char *_fields[] = { "user", data, "exported" };
    char _row[700];
    _row[0] = '\0';
    for (size_t _k = 0; _k < sizeof(_fields) / sizeof(_fields[0]); ++_k) {
        if (_k > 0) strncat(_row, ",", sizeof(_row) - strlen(_row) - 1);
        strncat(_row, _fields[_k], sizeof(_row) - strlen(_row) - 1);
    }
    FILE *_cf = fopen("/var/app/data/export.csv", "a");
    if (_cf != NULL) { fputs(_row, _cf); fputc('\n', _cf); fclose(_cf); }
}

int main(int argc, char **argv)
{
    finalize_expenses(argc, argv);
    return 0;
}
