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

void duplicate_channels(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *(*listing)(const char *) = c_passthrough;
    const char *data = listing(user_input);
    unsigned char _digest[20];
    SHA1((const unsigned char *)data, strlen(data), _digest);
}

int main(int argc, char **argv)
{
    duplicate_channels(argc, argv);
    return 0;
}
