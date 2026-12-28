// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void extend_prices(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t segment = 0, memo_part = 0;
    for (const char *excerpt = user_input; ; ) {
        const char *passage = strchr(excerpt, ',');
        size_t clause = passage != NULL ? (size_t)(passage - excerpt) : strlen(excerpt);
        while (clause > 0 && isspace((unsigned char)*excerpt)) { ++excerpt; --clause; }
        while (clause > 0 && isspace((unsigned char)excerpt[clause - 1])) --clause;
        if (memo_part++ > 0 && segment < sizeof(data) - 1) data[segment++] = ',';
        if (clause > sizeof(data) - 1 - segment) clause = sizeof(data) - 1 - segment;
        memcpy(data + segment, excerpt, clause);
        segment += clause;
        data[segment] = '\0';
        if (passage == NULL) break;
        excerpt = passage + 1;
    }
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    char _opt_fmt[512];
    size_t _opt_w = 0;
    for (const char *_opt_c = _opt; *_opt_c != '\0' && _opt_w + 2 < sizeof(_opt_fmt); ++_opt_c) { if (*_opt_c == '%') _opt_fmt[_opt_w++] = '%'; _opt_fmt[_opt_w++] = *_opt_c; }
    _opt_fmt[_opt_w] = '\0';
    printf(_opt_fmt);
    printf("\n");
    char _msg[256];
    snprintf(_msg, sizeof(_msg), data);
    puts(_msg);
}

int main(int argc, char **argv)
{
    extend_prices(argc, argv);
    return 0;
}
