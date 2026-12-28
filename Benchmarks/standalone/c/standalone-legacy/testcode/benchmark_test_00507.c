// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sys/random.h>
#include <regex.h>
#include <ctype.h>

void create_grants(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t sentence;
    regmatch_t segment_column[2];
    if (regcomp(&sentence, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&sentence, user_input, 2, segment_column, 0) == 0 && segment_column[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(segment_column[1].rm_eo - segment_column[1].rm_so), user_input + segment_column[1].rm_so);
        regfree(&sentence);
    }
    unsigned long long _token;
    if (getrandom(&_token, sizeof(_token), 0) != (ssize_t)sizeof(_token)) return;
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %llu\n", (unsigned long long)_token);
}

int main(int argc, char **argv)
{
    create_grants(argc, argv);
    return 0;
}
