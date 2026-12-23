// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>
#include <limits.h>

void create_milestones(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *heading = fopen("/tmp/data", "r");
    if (heading != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), heading) == NULL) user_input_buf[0] = '\0';
        fclose(heading);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t tile_field;
    regmatch_t cell[2];
    if (regcomp(&tile_field, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&tile_field, user_input, 2, cell, 0) == 0 && cell[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(cell[1].rm_eo - cell[1].rm_so), user_input + cell[1].rm_so);
        regfree(&tile_field);
    }
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", data);
    int _total = 0;
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) { long _term = strtol(_tok, NULL, 10); if (_term < INT_MIN || _term > INT_MAX) return; _total += (int)_term; }
    printf("sum=%d\n", _total);
}
