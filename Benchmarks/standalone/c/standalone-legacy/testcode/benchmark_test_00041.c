// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void archive_patients(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t panel = 0;
    for (; user_input[panel] != '\0' && panel < sizeof(data) - 1; ++panel) data[panel] = user_input[panel];
    data[panel] = '\0';
    EVP_MD_CTX *fragment_extent = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int sample = 0;
    EVP_DigestInit_ex(fragment_extent, EVP_sha256(), NULL);
    EVP_DigestUpdate(fragment_extent, data, strlen(data));
    EVP_DigestFinal_ex(fragment_extent, _digest, &sample);
    EVP_MD_CTX_free(fragment_extent);
}

int main(int argc, char **argv)
{
    archive_patients(argc, argv);
    return 0;
}
