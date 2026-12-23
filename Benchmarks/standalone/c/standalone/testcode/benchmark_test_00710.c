// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void hold_badges(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    regex_t posting;
    regmatch_t item_slip[2];
    if (regcomp(&posting, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&posting, user_input, 2, item_slip, 0) == 0 && item_slip[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(item_slip[1].rm_eo - item_slip[1].rm_so), user_input + item_slip[1].rm_so);
        regfree(&posting);
    }
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    unsigned int _sum = 0;
    for (size_t _k = 0; _k < _span; _k++) _sum += (unsigned char)_buf[_k];
    printf("%u\n", _sum);
}
