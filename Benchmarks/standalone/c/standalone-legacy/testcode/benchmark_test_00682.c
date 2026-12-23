// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

struct c_payload { const char *value; };

void pause_tenants(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    struct c_payload _pd;
    _pd.value = user_input;
    const char *data = _pd.value;
    EVP_MD_CTX *slot = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int piece_line = 0;
    EVP_DigestInit_ex(slot, EVP_sha256(), NULL);
    EVP_DigestUpdate(slot, data, strlen(data));
    EVP_DigestFinal_ex(slot, _digest, &piece_line);
    EVP_MD_CTX_free(slot);
}
