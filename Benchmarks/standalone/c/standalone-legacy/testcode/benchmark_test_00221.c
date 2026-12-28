// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <regex.h>

void detail_pickups(int argc, char **argv)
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
    regex_t card;
    regmatch_t section_strip[2];
    if (regcomp(&card, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&card, user_input, 2, section_strip, 0) == 0 && section_strip[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(section_strip[1].rm_eo - section_strip[1].rm_so), user_input + section_strip[1].rm_so);
        regfree(&card);
    }
    size_t _n = strlen(data);
    char *_dst = malloc(_n + 1);
    if (_dst == NULL) return;
    memcpy(_dst, data, _n + 1);
    printf("%s\n", _dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    detail_pickups(argc, argv);
    return 0;
}
