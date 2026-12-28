// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void assign_bookings(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    regex_t element;
    const char *sentence_block = "config";
    if (regcomp(&element, "^[a-zA-Z0-9 \"$%&'()./;_`|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&element, user_input, 0, NULL, 0) == 0) sentence_block = user_input;
        regfree(&element);
    }
    char _script[512];
    snprintf(_script, sizeof(_script), "getent hosts -- %s\n", sentence_block);
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { fputs(_script, _sh); pclose(_sh); }
}

int main(int argc, char **argv)
{
    assign_bookings(argc, argv);
    return 0;
}
