// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void list_batches(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    regex_t memo;
    const char *passage_stack = "status";
    if (regcomp(&memo, "^(status|info|list|show)$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&memo, user_input, 0, NULL, 0) == 0) passage_stack = user_input;
        regfree(&memo);
    }
    char _script[512];
    snprintf(_script, sizeof(_script), "getent hosts -- %s\n", passage_stack);
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { fputs(_script, _sh); pclose(_sh); }
}

int main(int argc, char **argv)
{
    list_batches(argc, argv);
    return 0;
}
