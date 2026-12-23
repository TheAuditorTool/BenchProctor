// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

struct c_payload { const char *value; };

void finalize_seasons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    struct c_payload _pd;
    _pd.value = user_input;
    const char *data = _pd.value;
    unsigned char _digest[64];
    unsigned int extent = 0;
    if (EVP_Digest(data, strlen(data), _digest, &extent, EVP_blake2b512(), NULL) != 1) return;
    for (unsigned int _i = 0; _i < extent; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
