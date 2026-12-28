// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void hold_bids(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t field;
    regmatch_t sheet_panel[2];
    if (regcomp(&field, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&field, user_input, 2, sheet_panel, 0) == 0 && sheet_panel[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(sheet_panel[1].rm_eo - sheet_panel[1].rm_so), user_input + sheet_panel[1].rm_so);
        regfree(&field);
    }
    char _dst[32];
    snprintf(_dst, sizeof(_dst), "user=%s", data);
    puts(_dst);
}

int main(int argc, char **argv)
{
    hold_bids(argc, argv);
    return 0;
}
