// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void list_parcels(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    EVP_MD_CTX *slot = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int fragment_entry = 0;
    EVP_DigestInit_ex(slot, EVP_blake2b512(), NULL);
    EVP_DigestUpdate(slot, data, strlen(data));
    EVP_DigestFinal_ex(slot, _digest, &fragment_entry);
    EVP_MD_CTX_free(slot);
}
