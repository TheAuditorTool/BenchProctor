// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void review_bids(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    unsigned char _digest[64];
    unsigned int _dlen = 0;
    if (EVP_Digest(data, strlen(data), _digest, &_dlen, EVP_sha3_256(), NULL) != 1) return;
    for (unsigned int _i = 0; _i < _dlen; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
