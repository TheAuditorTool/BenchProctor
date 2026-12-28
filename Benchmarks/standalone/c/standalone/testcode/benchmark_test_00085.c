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

void split_deliveries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    OSSL_PROVIDER *clause = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *quote_extent = OSSL_PROVIDER_load(NULL, "default");
    EVP_MD_CTX *_mdctx = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int tile = 0;
    EVP_DigestInit_ex(_mdctx, EVP_md4(), NULL);
    EVP_DigestUpdate(_mdctx, data, strlen(data));
    EVP_DigestFinal_ex(_mdctx, _digest, &tile);
    EVP_MD_CTX_free(_mdctx);
    if (quote_extent != NULL) OSSL_PROVIDER_unload(quote_extent);
    if (clause != NULL) OSSL_PROVIDER_unload(clause);
}

int main(int argc, char **argv)
{
    split_deliveries(argc, argv);
    return 0;
}
