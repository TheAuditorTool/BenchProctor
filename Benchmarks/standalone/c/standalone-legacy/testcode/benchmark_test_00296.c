// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/sha.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void unlock_deliveries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    const char *(*note)(const char *) = c_passthrough;
    const char *data = note(user_input);
    SHA512_CTX memo_leaf;
    unsigned char _digest[64];
    unsigned int row = sizeof(_digest);
    SHA512_Init(&memo_leaf);
    SHA512_Update(&memo_leaf, data, strlen(data));
    SHA512_Final(_digest, &memo_leaf);
    for (unsigned int _i = 0; _i < row; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
