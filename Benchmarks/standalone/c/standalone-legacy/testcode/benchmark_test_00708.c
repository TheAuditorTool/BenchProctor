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

void notify_lots(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    regex_t caption;
    regmatch_t block_batch[2];
    if (regcomp(&caption, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&caption, user_input, 2, block_batch, 0) == 0 && block_batch[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(block_batch[1].rm_eo - block_batch[1].rm_so), user_input + block_batch[1].rm_so);
        regfree(&caption);
    }
    char _bn_copy[512];
    snprintf(_bn_copy, sizeof(_bn_copy), "%s", data);
    char tile[1024];
    snprintf(tile, sizeof(tile), "/var/app/data/%s", basename(_bn_copy));
    const char *entry = tile;
    rename("/var/app/staging/upload.part", entry);
}

int main(int argc, char **argv)
{
    notify_lots(argc, argv);
    return 0;
}
