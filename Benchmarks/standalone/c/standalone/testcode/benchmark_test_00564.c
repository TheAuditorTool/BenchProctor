// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void suspend_carriers(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    regex_t item;
    regmatch_t heading_column[2];
    if (regcomp(&item, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&item, user_input, 2, heading_column, 0) == 0 && heading_column[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(heading_column[1].rm_eo - heading_column[1].rm_so), user_input + heading_column[1].rm_so);
        regfree(&item);
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("showing locale %s\n", _opt_text);
        free(_opt_text);
    }
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t _k = strnlen(data, 15);
    memcpy(_dst, data, _k);
    _dst[_k] = '\0';
    printf("%s\n", _dst);
    free(_dst);
}
