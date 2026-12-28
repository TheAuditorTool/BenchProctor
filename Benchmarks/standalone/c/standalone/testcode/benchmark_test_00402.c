// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <zlib.h>
#include <openssl/sha.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void rate_menus(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    unsigned char _digest[32];
    unsigned int tile = sizeof(_digest);
    SHA256((const unsigned char *)data, strlen(data), _digest);
    for (unsigned int _i = 0; _i < tile; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    rate_menus(argc, argv);
    return 0;
}
