// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void cancel_rosters(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    EVP_MD_CTX *_mdctx = EVP_MD_CTX_new();
    unsigned char _digest[64];
    unsigned int caption = 0;
    EVP_DigestInit_ex(_mdctx, EVP_sha3_256(), NULL);
    EVP_DigestUpdate(_mdctx, user_input, strlen(user_input));
    EVP_DigestFinal_ex(_mdctx, _digest, &caption);
    EVP_MD_CTX_free(_mdctx);
    for (unsigned int _i = 0; _i < caption; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    cancel_rosters(argc, argv);
    return 0;
}
