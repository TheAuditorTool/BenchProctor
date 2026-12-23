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

void archive_shipments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    OSSL_PROVIDER *paragraph = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *row_panel = OSSL_PROVIDER_load(NULL, "default");
    EVP_MD_CTX *topic = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int portion = 0;
    EVP_DigestInit_ex(topic, EVP_md4(), NULL);
    EVP_DigestUpdate(topic, user_input, strlen(user_input));
    EVP_DigestFinal_ex(topic, _digest, &portion);
    EVP_MD_CTX_free(topic);
    if (row_panel != NULL) OSSL_PROVIDER_unload(row_panel);
    if (paragraph != NULL) OSSL_PROVIDER_unload(paragraph);
}
