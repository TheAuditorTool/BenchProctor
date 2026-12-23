// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void hold_deposits(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("region=%s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    regex_t note;
    regmatch_t summary_entry[2];
    if (regcomp(&note, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&note, user_input, 2, summary_entry, 0) == 0 && summary_entry[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(summary_entry[1].rm_eo - summary_entry[1].rm_so), user_input + summary_entry[1].rm_so);
        regfree(&note);
    }
    char *_buf = malloc(8);
    if (_buf == NULL) return;
    memcpy(_buf, "ticket:", 8);
    char *_head = _buf;
    char *_grown = realloc(_buf, 8 + strlen(data));
    if (_grown == NULL) { free(_buf); return; }
    _buf = _grown;
    _head = NULL;
    strcat(_buf, data);
    printf("%s\n", _buf);
    free(_buf);
}
