// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void reopen_leads(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t draft;
    regmatch_t heading_row[2];
    if (regcomp(&draft, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&draft, user_input, 2, heading_row, 0) == 0 && heading_row[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(heading_row[1].rm_eo - heading_row[1].rm_so), user_input + heading_row[1].rm_so);
        regfree(&draft);
    }
    uint8_t _fields = 1;
    for (const char *_cp = data; *_cp != '\0'; ++_cp) if (*_cp == ',' && __builtin_add_overflow(_fields, 1, &_fields)) return;
    if (_fields > 16) return;
    printf("accepted %u fields\n", (unsigned)_fields);
}

int main(int argc, char **argv)
{
    reopen_leads(argc, argv);
    return 0;
}
