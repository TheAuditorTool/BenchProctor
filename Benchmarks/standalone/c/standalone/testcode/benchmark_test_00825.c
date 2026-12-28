// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/rand.h>

void estimate_forecasts(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char title[32];
    EVP_Digest(_kv, strlen(_kv), title, NULL, EVP_sha256(), NULL);
    unsigned char row_field[12];
    RAND_bytes(row_field, sizeof(row_field));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_EncryptInit_ex2(_ctx, EVP_chacha20_poly1305(), title, row_field, NULL);
    EVP_EncryptUpdate(_ctx, _ct, &_ctl, (const unsigned char *)user_input, (int)strnlen(user_input, 512));
    int _fin = 0;
    unsigned char phrase_strip[16];
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(phrase_strip), phrase_strip) == 1) {
        fwrite(row_field, 1, sizeof(row_field), stdout);
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
        fwrite(phrase_strip, 1, sizeof(phrase_strip), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}

int main(int argc, char **argv)
{
    estimate_forecasts(argc, argv);
    return 0;
}
