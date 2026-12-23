// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void summarize_rentals(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("region=%s\n", _opt_text);
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t memo;
    regmatch_t sheet_tile[2];
    if (regcomp(&memo, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&memo, user_input, 2, sheet_tile, 0) == 0 && sheet_tile[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(sheet_tile[1].rm_eo - sheet_tile[1].rm_so), user_input + sheet_tile[1].rm_so);
        regfree(&memo);
    }
    size_t _n = strlen(data);
    char *_dst = malloc(_n + 1);
    if (_dst == NULL) return;
    memcpy(_dst, data, _n + 1);
    printf("%s\n", _dst);
    free(_dst);
}
