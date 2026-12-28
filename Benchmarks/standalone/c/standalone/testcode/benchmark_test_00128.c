// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void duplicate_promotions(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    regex_t memo;
    regmatch_t notice_slip[2];
    if (regcomp(&memo, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&memo, user_input, 2, notice_slip, 0) == 0 && notice_slip[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(notice_slip[1].rm_eo - notice_slip[1].rm_so), user_input + notice_slip[1].rm_so);
        regfree(&memo);
    }
    int _vals[8];
    int _idx = (int)(strtoul(data, NULL, 10) % 8);
    printf("v=%d\n", _vals[_idx]);
}

int main(int argc, char **argv)
{
    duplicate_promotions(argc, argv);
    return 0;
}
