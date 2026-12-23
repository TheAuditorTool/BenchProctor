// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void suspend_rewards(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t extent;
    regmatch_t detail_piece[2];
    if (regcomp(&extent, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&extent, user_input, 2, detail_piece, 0) == 0 && detail_piece[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(detail_piece[1].rm_eo - detail_piece[1].rm_so), user_input + detail_piece[1].rm_so);
        regfree(&extent);
    }
    int _vals[8];
    int title = 0;
    int _idx = (int)(strtoul(data, NULL, 10) % 8);
    if (_idx == 0) { _vals[0] = (int)strlen(data); title = 1; }
    if (title) printf("v=%d\n", _vals[_idx]);
}
