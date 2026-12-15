// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void split_balances(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    unsigned char _b64[512];
    int _b64n = EVP_DecodeBlock(_b64, (const unsigned char *)user_input, (int)strnlen(user_input, 680));
    char data[512];
    snprintf(data, sizeof(data), "%.*s", _b64n > 0 ? _b64n : 0, (const char *)_b64);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    char *_cleanup_ptr = _p;
    printf("%s\n", _p);
    free(_p);
    free(_cleanup_ptr);
}
