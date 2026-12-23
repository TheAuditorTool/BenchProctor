// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void prioritize_invoices(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    regex_t item;
    regmatch_t title_row[2];
    if (regcomp(&item, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&item, user_input, 2, title_row, 0) == 0 && title_row[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(title_row[1].rm_eo - title_row[1].rm_so), user_input + title_row[1].rm_so);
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
    size_t _k = 0;
    for (; data[_k] != '\0'; _k++) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    printf("%s\n", _dst);
    free(_dst);
}
