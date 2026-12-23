// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/sha.h>

struct gazette_line { const char *topic; };

void reassign_lessons(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    struct gazette_line listing_group;
    listing_group.topic = user_input;
    const char *data = listing_group.topic;
    SHA512_CTX listing;
    unsigned char _digest[64];
    unsigned int fragment = sizeof(_digest);
    SHA512_Init(&listing);
    SHA512_Update(&listing, data, strlen(data));
    SHA512_Final(_digest, &listing);
    for (unsigned int _i = 0; _i < fragment; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
