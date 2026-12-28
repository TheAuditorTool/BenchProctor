// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void reschedule_shipments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    EVP_MD_CTX *_mdctx = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int tile = 0;
    EVP_DigestInit_ex(_mdctx, EVP_blake2b512(), NULL);
    EVP_DigestUpdate(_mdctx, data, strlen(data));
    EVP_DigestFinal_ex(_mdctx, _digest, &tile);
    EVP_MD_CTX_free(_mdctx);
}

int main(int argc, char **argv)
{
    reschedule_shipments(argc, argv);
    return 0;
}
