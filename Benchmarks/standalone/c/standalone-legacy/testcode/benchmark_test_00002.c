// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void prioritize_events(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *chunk = fmemopen(data, sizeof(data) - 1, "w");
    if (chunk != NULL) { fputs(user_input, chunk); fclose(chunk); }
    regex_t listing_extent;
    const char *column = "config";
    if (regcomp(&listing_extent, "^[a-zA-Z0-9 !#%'()+,./:;=@_|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&listing_extent, data, 0, NULL, 0) == 0) column = data;
        regfree(&listing_extent);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", column, (long)time(NULL));
        fclose(_exp);
    }
}
