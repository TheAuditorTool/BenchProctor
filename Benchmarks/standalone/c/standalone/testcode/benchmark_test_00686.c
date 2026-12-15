// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void reassign_segments(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    regex_t _re;
    const char *arg = "asc";
    if (regcomp(&_re, "^(asc|desc|name|created)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, user_input, 0, NULL, 0) == 0) arg = user_input;
        regfree(&_re);
    }
    char _script[512];
    snprintf(_script, sizeof(_script), "getent hosts -- %s\n", arg);
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { fputs(_script, _sh); pclose(_sh); }
}
