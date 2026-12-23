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

void publish_tasks(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    OSSL_PROVIDER *clause = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *text_card = OSSL_PROVIDER_load(NULL, "default");
    EVP_MD_CTX *outline = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int remark = 0;
    EVP_DigestInit_ex(outline, EVP_md4(), NULL);
    EVP_DigestUpdate(outline, data, strlen(data));
    EVP_DigestFinal_ex(outline, _digest, &remark);
    EVP_MD_CTX_free(outline);
    if (text_card != NULL) OSSL_PROVIDER_unload(text_card);
    if (clause != NULL) OSSL_PROVIDER_unload(clause);
}
