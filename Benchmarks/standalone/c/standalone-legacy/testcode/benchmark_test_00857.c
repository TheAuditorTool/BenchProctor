// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void split_reservations(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    regex_t _opt_re;
    const char *_opt_kept = "config";
    if (regcomp(&_opt_re, "^[a-zA-Z0-9 #._~-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_opt_re, _opt, 0, NULL, 0) == 0) _opt_kept = _opt;
        regfree(&_opt_re);
    }
    printf("format: %s\n", _opt_kept);
    const char *user_input = (argc > 1) ? argv[1] : "";
    regex_t clause;
    const char *draft_leaf = "config";
    if (regcomp(&clause, "^(config|data|index|schema)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&clause, user_input, 0, NULL, 0) == 0) draft_leaf = user_input;
        regfree(&clause);
    }
    char listing[512];
    snprintf(listing, sizeof(listing), "/var/app/data/%s", draft_leaf);
    remove(listing);
}
