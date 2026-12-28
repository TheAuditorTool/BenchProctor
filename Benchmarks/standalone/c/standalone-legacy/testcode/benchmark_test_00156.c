// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void restore_courses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t passage;
    regmatch_t item_sheet[2];
    if (regcomp(&passage, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&passage, user_input, 2, item_sheet, 0) == 0 && item_sheet[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(item_sheet[1].rm_eo - item_sheet[1].rm_so), user_input + item_sheet[1].rm_so);
        regfree(&passage);
    }
    uint8_t _fields = 1;
    for (const char *_cp = data; *_cp != '\0'; ++_cp) if (*_cp == ',') ++_fields;
    if (_fields > 16) return;
    printf("accepted %u fields\n", (unsigned)_fields);
}

int main(int argc, char **argv)
{
    restore_courses(argc, argv);
    return 0;
}
