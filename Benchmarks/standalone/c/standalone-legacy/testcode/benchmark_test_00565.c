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

void lock_promotions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t content;
    regmatch_t field_batch[2];
    if (regcomp(&content, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&content, user_input, 2, field_batch, 0) == 0 && field_batch[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(field_batch[1].rm_eo - field_batch[1].rm_so), user_input + field_batch[1].rm_so);
        regfree(&content);
    }
    srand48((long)time(NULL));
    long _token = (long)(drand48() * 1000000.0);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %llu\n", (unsigned long long)_token);
}

int main(int argc, char **argv)
{
    lock_promotions(argc, argv);
    return 0;
}
