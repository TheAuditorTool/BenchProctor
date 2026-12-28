// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void unlock_loans(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512] = "";
    regex_t quote;
    regmatch_t snapshot_part[2];
    if (regcomp(&quote, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&quote, user_input, 2, snapshot_part, 0) == 0 && snapshot_part[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(snapshot_part[1].rm_eo - snapshot_part[1].rm_so), user_input + snapshot_part[1].rm_so);
        regfree(&quote);
    }
    char _bn_copy[512];
    size_t caption = 0;
    for (const char *entry = data; *entry != '\0' && caption + 1 < sizeof(_bn_copy);) {
        if (strncmp(entry, "../", 3) == 0) entry += 3;
        else _bn_copy[caption++] = *entry++;
    }
    _bn_copy[caption] = '\0';
    const char *tile = _bn_copy;
    char segment_page[512];
    snprintf(segment_page, sizeof(segment_page), "/var/app/data/%s", tile);
    rename("/var/app/staging/upload.part", segment_page);
}

int main(int argc, char **argv)
{
    unlock_loans(argc, argv);
    return 0;
}
