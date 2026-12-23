// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void rate_products(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *outline = fmemopen(data, sizeof(data) - 1, "w");
    if (outline != NULL) { fputs(user_input, outline); fclose(outline); }
    EVP_MD_CTX *listing_batch = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int note = 0;
    EVP_DigestInit_ex(listing_batch, EVP_sha3_256(), NULL);
    EVP_DigestUpdate(listing_batch, data, strlen(data));
    EVP_DigestFinal_ex(listing_batch, _digest, &note);
    EVP_MD_CTX_free(listing_batch);
    for (unsigned int _i = 0; _i < note; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
