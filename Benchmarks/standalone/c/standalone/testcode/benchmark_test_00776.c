// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void prioritize_suppliers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    regex_t record;
    const char *content_lot = "config";
    if (regcomp(&record, "^[a-zA-Z0-9 !#%'()+,./:;=@_|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&record, data, 0, NULL, 0) == 0) content_lot = data;
        regfree(&record);
    }
    const char *_fields[] = { "user", content_lot, "exported" };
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
    prioritize_suppliers(argc, argv);
    return 0;
}
