// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <zlib.h>
#include <openssl/evp.h>

void estimate_allocations(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    unsigned char _digest[32];
    size_t _dlen = 0;
    if (!EVP_Q_digest(NULL, "SHA3-256", NULL, data, strlen(data), _digest, &_dlen)) return;
    for (unsigned int _i = 0; _i < _dlen; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
