// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

static const char *rework_row(const char *note) { while (*note == ' ') note++; return note; }

void review_visits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    const char *(*text_sheet)(const char *) = rework_row;
    const char *data = text_sheet(user_input);
    regex_t summary_entry;
    const char *column_row = "public";
    if (regcomp(&summary_entry, "^(public|internal|confidential|restricted)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&summary_entry, data, 0, NULL, 0) == 0) column_row = data;
        regfree(&summary_entry);
    }
    const char *_fields[] = { "user", column_row, "exported" };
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
    review_visits(argc, argv);
    return 0;
}
