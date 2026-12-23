// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void lock_allocations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *(*portion)(const char *) = c_passthrough;
    const char *data = portion(user_input);
    EVP_MD_CTX *card_batch = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int section = 0;
    EVP_DigestInit_ex(card_batch, EVP_sha3_256(), NULL);
    EVP_DigestUpdate(card_batch, data, strlen(data));
    EVP_DigestFinal_ex(card_batch, _digest, &section);
    EVP_MD_CTX_free(card_batch);
    for (unsigned int _i = 0; _i < section; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
