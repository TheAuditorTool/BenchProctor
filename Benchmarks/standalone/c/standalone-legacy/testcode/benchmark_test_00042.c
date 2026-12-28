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

void reopen_payments(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t panel = 0;
    for (; user_input[panel] != '\0' && panel < sizeof(data) - 1; ++panel) data[panel] = user_input[panel];
    data[panel] = '\0';
    OSSL_PROVIDER *paragraph_sheet = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *cell = OSSL_PROVIDER_load(NULL, "default");
    EVP_MD_CTX *sample = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int title = 0;
    EVP_DigestInit_ex(sample, EVP_md4(), NULL);
    EVP_DigestUpdate(sample, data, strlen(data));
    EVP_DigestFinal_ex(sample, _digest, &title);
    EVP_MD_CTX_free(sample);
    if (cell != NULL) OSSL_PROVIDER_unload(cell);
    if (paragraph_sheet != NULL) OSSL_PROVIDER_unload(paragraph_sheet);
}

int main(int argc, char **argv)
{
    reopen_payments(argc, argv);
    return 0;
}
