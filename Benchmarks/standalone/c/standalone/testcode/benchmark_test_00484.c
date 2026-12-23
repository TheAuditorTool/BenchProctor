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

void notify_orders(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *cell = fopen("/tmp/data", "r");
    if (cell != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), cell) == NULL) user_input_buf[0] = '\0';
        fclose(cell);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t panel_card;
    regmatch_t paragraph[2];
    if (regcomp(&panel_card, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&panel_card, user_input, 2, paragraph, 0) == 0 && paragraph[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(paragraph[1].rm_eo - paragraph[1].rm_so), user_input + paragraph[1].rm_so);
        regfree(&panel_card);
    }
    char _list[256];
    snprintf(_list, sizeof(_list), "%s", data);
    int _total = 0;
    for (char *_tok = strtok(_list, ","); _tok != NULL; _tok = strtok(NULL, ",")) { long _term = strtol(_tok, NULL, 10); if (_term < INT_MIN || _term > INT_MAX || __builtin_add_overflow(_total, (int)_term, &_total)) return; }
    printf("sum=%d\n", _total);
}
