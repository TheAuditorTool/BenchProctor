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

struct c_payload { const char *value; };

void confirm_positions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    struct c_payload _pd;
    _pd.value = user_input;
    const char *data = _pd.value;
    OSSL_PROVIDER *remark = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *card_record = OSSL_PROVIDER_load(NULL, "default");
    EVP_MD_CTX *row = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int outline = 0;
    EVP_DigestInit_ex(row, EVP_md4(), NULL);
    EVP_DigestUpdate(row, data, strlen(data));
    EVP_DigestFinal_ex(row, _digest, &outline);
    EVP_MD_CTX_free(row);
    if (card_record != NULL) OSSL_PROVIDER_unload(card_record);
    if (remark != NULL) OSSL_PROVIDER_unload(remark);
}
