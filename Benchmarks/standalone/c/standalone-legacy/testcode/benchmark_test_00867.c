// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void merge_pickups(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t listing;
    regmatch_t memo_piece[2];
    if (regcomp(&listing, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&listing, user_input, 2, memo_piece, 0) == 0 && memo_piece[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(memo_piece[1].rm_eo - memo_piece[1].rm_so), user_input + memo_piece[1].rm_so);
        regfree(&listing);
    }
    char chunk[512];
    snprintf(chunk, sizeof(chunk), "/var/app/data/%s", data);
    remove(chunk);
}
