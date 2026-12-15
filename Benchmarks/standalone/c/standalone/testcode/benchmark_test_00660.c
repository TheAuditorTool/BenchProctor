// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void prioritize_events(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    unsigned char _digest[64];
    size_t _dlen = 0;
    EVP_Q_digest(NULL, "BLAKE2B-512", NULL, user_input, strlen(user_input), _digest, &_dlen);
}
