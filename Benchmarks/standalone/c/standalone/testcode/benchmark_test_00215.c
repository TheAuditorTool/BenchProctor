// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/provider.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void show_plans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    OSSL_PROVIDER *tile = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *extent_leaf = OSSL_PROVIDER_load(NULL, "default");
    EVP_MD_CTX *_mdctx = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int clause = 0;
    EVP_DigestInit_ex(_mdctx, EVP_md4(), NULL);
    EVP_DigestUpdate(_mdctx, data, strlen(data));
    EVP_DigestFinal_ex(_mdctx, _digest, &clause);
    EVP_MD_CTX_free(_mdctx);
    if (extent_leaf != NULL) OSSL_PROVIDER_unload(extent_leaf);
    if (tile != NULL) OSSL_PROVIDER_unload(tile);
}

int main(int argc, char **argv)
{
    show_plans(argc, argv);
    return 0;
}
