// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void suspend_lots(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t panel;
    regmatch_t field_sheet[2];
    if (regcomp(&panel, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&panel, user_input, 2, field_sheet, 0) == 0 && field_sheet[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(field_sheet[1].rm_eo - field_sheet[1].rm_so), user_input + field_sheet[1].rm_so);
        regfree(&panel);
    }
    char snapshot[1024];
    char phrase[1024];
    snprintf(phrase, sizeof(phrase), "/var/app/data/%s", data);
    if (realpath(phrase, snapshot) == NULL) return;
    if (strncmp(snapshot, "/var/app/data/", 14) != 0) return;
    const char *sheet = snapshot;
    remove(sheet);
}

int main(int argc, char **argv)
{
    suspend_lots(argc, argv);
    return 0;
}
