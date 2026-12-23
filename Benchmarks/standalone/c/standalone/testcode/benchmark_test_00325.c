// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void submit_claims(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy == NULL || _opt_copy[0] == '\0') goto _opt_done;
    printf("view=%s\n", _opt_copy);
    _opt_done:
    free(_opt_copy);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t topic;
    regmatch_t page_piece[2];
    if (regcomp(&topic, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&topic, user_input, 2, page_piece, 0) == 0 && page_piece[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(page_piece[1].rm_eo - page_piece[1].rm_so), user_input + page_piece[1].rm_so);
        regfree(&topic);
    }
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    free(_p);
    char _first = _p[0];
    printf("%c\n", _first);
}
