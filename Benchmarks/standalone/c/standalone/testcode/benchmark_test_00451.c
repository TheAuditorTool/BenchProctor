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

void assign_articles(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    OSSL_PROVIDER *fragment = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *card_row = OSSL_PROVIDER_load(NULL, "default");
    EVP_MD_CTX *portion = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int section = 0;
    EVP_DigestInit_ex(portion, EVP_md4(), NULL);
    EVP_DigestUpdate(portion, data, strlen(data));
    EVP_DigestFinal_ex(portion, _digest, &section);
    EVP_MD_CTX_free(portion);
    if (card_row != NULL) OSSL_PROVIDER_unload(card_row);
    if (fragment != NULL) OSSL_PROVIDER_unload(fragment);
}
