// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

struct compendium_unit { const char *summary_leaf; };

void finalize_teams(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    struct compendium_unit sentence_column;
    sentence_column.summary_leaf = user_input;
    const char *data = sentence_column.summary_leaf;
    regex_t _re;
    const char *item_tile = "info";
    if (regcomp(&_re, "^(info|warn|error|debug)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) item_tile = data;
        regfree(&_re);
    }
    dprintf(STDERR_FILENO, "login attempt user=%s\n", item_tile);
}

int main(int argc, char **argv)
{
    finalize_teams(argc, argv);
    return 0;
}
