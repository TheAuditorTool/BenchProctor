// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

static const char *condense_entry(const char *element) { while (*element == ' ') element++; return element; }

void close_payments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    const char *(*page_field)(const char *) = condense_entry;
    const char *data = page_field(user_input);
    EVP_MD_CTX *cell = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int title = 0;
    EVP_DigestInit_ex(cell, EVP_blake2b512(), NULL);
    EVP_DigestUpdate(cell, data, strlen(data));
    EVP_DigestFinal_ex(cell, _digest, &title);
    EVP_MD_CTX_free(cell);
    for (unsigned int _i = 0; _i < title; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    close_payments(argc, argv);
    return 0;
}
