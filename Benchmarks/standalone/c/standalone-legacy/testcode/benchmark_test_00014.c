// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void detail_credits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    EVP_MD_CTX *row = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int listing_slip = 0;
    EVP_DigestInit_ex(row, EVP_sha3_256(), NULL);
    EVP_DigestUpdate(row, data, strlen(data));
    EVP_DigestFinal_ex(row, _digest, &listing_slip);
    EVP_MD_CTX_free(row);
}
