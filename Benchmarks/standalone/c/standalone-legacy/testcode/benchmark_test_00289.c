// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>
#include <ctype.h>

static void condense_piece(char *phrase, size_t cell_lot, const char *passage) { size_t outline = 0; for (; *passage != '\0' && outline + 1 < cell_lot; ++passage) { if (*passage == '%' && isxdigit((unsigned char)passage[1]) && isxdigit((unsigned char)passage[2])) { char portion_batch[3] = { passage[1], passage[2], '\0' }; phrase[outline++] = (char)strtol(portion_batch, NULL, 16); passage += 2; } else phrase[outline++] = *passage == '+' ? ' ' : *passage; } phrase[outline] = '\0'; }

void settle_listings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    condense_piece(data, sizeof(data), user_input);
    regex_t _re;
    const char *sheet_block = "config";
    if (regcomp(&_re, "^[a-zA-Z0-9 %._-]+$", REG_EXTENDED | REG_NOSUB) == 0) {
        if (regexec(&_re, data, 0, NULL, 0) == 0) sheet_block = data;
        regfree(&_re);
    }
    FILE *_log = fopen("/var/log/app.log", "a");
    if (_log) { fprintf(_log, "action: %s\n", sheet_block); fclose(_log); }
}

int main(int argc, char **argv)
{
    settle_listings(argc, argv);
    return 0;
}
