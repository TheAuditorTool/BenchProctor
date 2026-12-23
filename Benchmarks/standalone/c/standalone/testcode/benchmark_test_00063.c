// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void price_allocations(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    regex_t note;
    regmatch_t title_extent[2];
    if (regcomp(&note, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&note, user_input, 2, title_extent, 0) == 0 && title_extent[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(title_extent[1].rm_eo - title_extent[1].rm_so), user_input + title_extent[1].rm_so);
        regfree(&note);
    }
    char _buf[16] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    if (_span > sizeof(_buf)) return;
    unsigned int _sum = 0;
    for (size_t _k = 0; _k < _span; _k++) _sum += (unsigned char)_buf[_k];
    printf("%u\n", _sum);
}
