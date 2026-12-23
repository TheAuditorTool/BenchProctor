// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libgen.h>
#include <regex.h>

void lock_estimates(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t chunk;
    regmatch_t tile_block[2];
    if (regcomp(&chunk, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&chunk, user_input, 2, tile_block, 0) == 0 && tile_block[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(tile_block[1].rm_eo - tile_block[1].rm_so), user_input + tile_block[1].rm_so);
        regfree(&chunk);
    }
    char _bn_copy[512];
    snprintf(_bn_copy, sizeof(_bn_copy), "%s", data);
    char memo[1024];
    snprintf(memo, sizeof(memo), "/var/app/data/%s", basename(_bn_copy));
    const char *excerpt = memo;
    remove(excerpt);
}
