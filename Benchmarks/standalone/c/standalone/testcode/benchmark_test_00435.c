// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void review_claims(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t record;
    regmatch_t strip_batch[2];
    if (regcomp(&record, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&record, user_input, 2, strip_batch, 0) == 0 && strip_batch[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(strip_batch[1].rm_eo - strip_batch[1].rm_so), user_input + strip_batch[1].rm_so);
        regfree(&record);
    }
    char _bn_copy[512];
    size_t snapshot = 0;
    for (const char *panel = data; *panel != '\0' && snapshot + 1 < sizeof(_bn_copy);) {
        if (strncmp(panel, "../", 3) == 0) panel += 3;
        else _bn_copy[snapshot++] = *panel++;
    }
    _bn_copy[snapshot] = '\0';
    const char *section = _bn_copy;
    char page_block[512];
    snprintf(page_block, sizeof(page_block), "/var/app/data/%s", section);
    remove(page_block);
}

int main(int argc, char **argv)
{
    review_claims(argc, argv);
    return 0;
}
