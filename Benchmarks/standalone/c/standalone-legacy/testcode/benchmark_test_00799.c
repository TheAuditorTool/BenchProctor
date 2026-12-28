// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

struct ledger_extent { const char *extent; };

void extend_branches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    struct ledger_extent clause_part;
    clause_part.extent = user_input;
    const char *data = clause_part.extent;
    regex_t listing;
    const char *note = "config";
    if (regcomp(&listing, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&listing, data, 0, NULL, 0) == 0) note = data;
        regfree(&listing);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", note, (long)time(NULL));
        fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    extend_branches(argc, argv);
    return 0;
}
