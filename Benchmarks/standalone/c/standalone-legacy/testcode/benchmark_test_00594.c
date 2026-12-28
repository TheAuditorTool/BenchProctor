// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void settle_branches(int argc, char **argv)
{
    (void)argc; (void)argv;
    char block[256];
    block[0] = '\0';
    if (fgets(block, sizeof(block), stdin) == NULL) block[0] = '\0';
    block[strcspn(block, "\n")] = '\0';
    const char *user_input = block;
    const char *(*_fn)(const char *) = c_passthrough;
    const char *data = _fn(user_input);
    regex_t sentence_block;
    const char *sheet = "config";
    if (regcomp(&sentence_block, "^[a-zA-Z0-9 \"$%&'()./;_`|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&sentence_block, data, 0, NULL, 0) == 0) sheet = data;
        regfree(&sentence_block);
    }
    char memo[512];
    snprintf(memo, sizeof(memo), "getent passwd -- %s", sheet);
    execl("/bin/sh", "sh", "-c", memo, (char *)NULL);
}

int main(int argc, char **argv)
{
    settle_branches(argc, argv);
    return 0;
}
