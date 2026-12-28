// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

struct logbook_panel { const char *part; };

void lock_agreements(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    struct logbook_panel piece_unit;
    piece_unit.part = user_input;
    const char *data = piece_unit.part;
    regex_t _re;
    const char *summary = "config";
    if (regcomp(&_re, "^[]a-zA-Z0-9 %,./:;=[_[:space:]-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) summary = data;
        regfree(&_re);
    }
    dprintf(STDERR_FILENO, "login attempt user=%s\n", summary);
}

int main(int argc, char **argv)
{
    lock_agreements(argc, argv);
    return 0;
}
