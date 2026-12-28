// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

struct notebook_row { const char *listing; };

void tally_events(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    struct notebook_row draft_lot;
    draft_lot.listing = user_input;
    const char *data = draft_lot.listing;
    regex_t caption_unit;
    const char *chunk_line = "config";
    if (regcomp(&caption_unit, "^[a-zA-Z0-9 #%._]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&caption_unit, data, 0, NULL, 0) == 0) chunk_line = data;
        regfree(&caption_unit);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", chunk_line, (long)time(NULL));
        fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    tally_events(argc, argv);
    return 0;
}
