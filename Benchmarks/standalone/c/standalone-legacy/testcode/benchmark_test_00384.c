// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

struct casebook_stack { const char *extent; };

void archive_discounts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    struct casebook_stack piece_card;
    piece_card.extent = user_input;
    const char *data = piece_card.extent;
    regex_t content;
    const char *chunk = "config";
    if (regcomp(&content, "^[a-zA-Z0-9 !#%'()+,./:;=@_|-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&content, data, 0, NULL, 0) == 0) chunk = data;
        regfree(&content);
    }
    FILE *_exp = fopen("/var/app/exports/users.csv", "a");
    if (_exp != NULL) {
        fprintf(_exp, "%s,%s,%ld\n", "user", chunk, (long)time(NULL));
        fclose(_exp);
    }
}

int main(int argc, char **argv)
{
    archive_discounts(argc, argv);
    return 0;
}
