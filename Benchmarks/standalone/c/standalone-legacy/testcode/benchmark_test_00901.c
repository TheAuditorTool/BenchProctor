// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void summarize_suppliers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    regex_t content;
    const char *posting_record = "config";
    if (regcomp(&content, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&content, data, 0, NULL, 0) == 0) posting_record = data;
        regfree(&content);
    }
    const char *_fields[] = { "user", posting_record, "exported" };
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
    summarize_suppliers(argc, argv);
    return 0;
}
