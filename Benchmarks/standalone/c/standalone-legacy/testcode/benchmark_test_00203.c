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

void detail_suppliers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    OSSL_PROVIDER *outline = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *part_column = OSSL_PROVIDER_load(NULL, "default");
    EVP_MD_CTX *note = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int remark = 0;
    EVP_DigestInit_ex(note, EVP_md4(), NULL);
    EVP_DigestUpdate(note, data, strlen(data));
    EVP_DigestFinal_ex(note, _digest, &remark);
    EVP_MD_CTX_free(note);
    if (part_column != NULL) OSSL_PROVIDER_unload(part_column);
    if (outline != NULL) OSSL_PROVIDER_unload(outline);
}
