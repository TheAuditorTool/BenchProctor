// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/rand.h>
#include <ctype.h>

void resume_clinics(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    size_t summary = 0;
    for (; user_input[summary] != '\0' && summary < sizeof(data) - 1; ++summary) data[summary] = user_input[summary];
    data[summary] = '\0';
    unsigned long long _token;
    if (RAND_bytes((unsigned char *)&_token, sizeof(_token)) != 1) return;
    char _hex[17];
    snprintf(_hex, sizeof(_hex), "%016llx", (unsigned long long)_token);
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %s\n", _hex);
}

int main(int argc, char **argv)
{
    resume_clinics(argc, argv);
    return 0;
}
