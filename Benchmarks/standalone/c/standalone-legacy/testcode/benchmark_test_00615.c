// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

struct casebook_block { const char *subject; };

void approve_addresses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    struct casebook_block phrase_page;
    phrase_page.subject = user_input;
    const char *data = phrase_page.subject;
    regex_t note;
    const char *listing = "config";
    if (regcomp(&note, "^[a-zA-Z0-9 !#%'()+,./:;=@_|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&note, data, 0, NULL, 0) == 0) listing = data;
        regfree(&note);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", listing, (long)time(NULL));
        fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    approve_addresses(argc, argv);
    return 0;
}
