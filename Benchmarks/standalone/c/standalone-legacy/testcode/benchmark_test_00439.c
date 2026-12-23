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

void merge_agreements(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = c_passthrough(user_input);
    EVP_MD_CTX *slot = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int panel_block = 0;
    EVP_DigestInit_ex(slot, EVP_blake2b512(), NULL);
    EVP_DigestUpdate(slot, data, strlen(data));
    EVP_DigestFinal_ex(slot, _digest, &panel_block);
    EVP_MD_CTX_free(slot);
    for (unsigned int _i = 0; _i < panel_block; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
