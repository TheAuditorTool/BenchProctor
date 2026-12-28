// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void schedule_vehicles(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("operator: %s\n", _opt_text);
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t title;
    regmatch_t sentence_block[2];
    if (regcomp(&title, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&title, user_input, 2, sentence_block, 0) == 0 && sentence_block[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(sentence_block[1].rm_eo - sentence_block[1].rm_so), user_input + sentence_block[1].rm_so);
        regfree(&title);
    }
    char _dst[16];
    size_t _n = strlen(data);
    memcpy(_dst, data, _n + 1);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    schedule_vehicles(argc, argv);
    return 0;
}
