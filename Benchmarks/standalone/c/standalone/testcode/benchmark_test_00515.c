// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void duplicate_products(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char column[32];
    EVP_Digest(_kv, strlen(_kv), column, NULL, EVP_sha256(), NULL);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_EncryptInit_ex2(_ctx, EVP_aes_256_ecb(), column, NULL, NULL);
    EVP_EncryptUpdate(_ctx, _ct, &_ctl, (const unsigned char *)user_input, (int)strnlen(user_input, 512));
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1) {
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}

int main(int argc, char **argv)
{
    duplicate_products(argc, argv);
    return 0;
}
