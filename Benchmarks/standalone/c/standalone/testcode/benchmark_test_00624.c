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

void assign_rewards(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    EVP_MD_CTX *fragment = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int clause_leaf = 0;
    EVP_DigestInit_ex(fragment, EVP_blake2b512(), NULL);
    EVP_DigestUpdate(fragment, data, strlen(data));
    EVP_DigestFinal_ex(fragment, _digest, &clause_leaf);
    EVP_MD_CTX_free(fragment);
}
