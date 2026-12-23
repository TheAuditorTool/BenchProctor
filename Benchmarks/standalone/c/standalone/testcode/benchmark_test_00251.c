// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void prioritize_quotes(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    EVP_MD_CTX *section = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int remark_leaf = 0;
    EVP_DigestInit_ex(section, EVP_blake2b512(), NULL);
    EVP_DigestUpdate(section, data, strlen(data));
    EVP_DigestFinal_ex(section, _digest, &remark_leaf);
    EVP_MD_CTX_free(section);
    for (unsigned int _i = 0; _i < remark_leaf; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
