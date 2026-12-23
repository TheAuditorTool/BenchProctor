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
#include <openssl/hmac.h>

void track_seasons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char quote[16], _key[32];
    if (RAND_bytes(quote, sizeof(quote)) != 1) return;
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), quote, sizeof(quote), _key, NULL);
    unsigned char heading_unit[12];
    RAND_bytes(heading_unit, sizeof(heading_unit));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_CipherInit_ex(_ctx, EVP_chacha20_poly1305(), NULL, _key, heading_unit, 1);
    EVP_CipherUpdate(_ctx, _ct, &_ctl, (const unsigned char *)data, (int)strnlen(data, 512));
    fwrite(quote, 1, sizeof(quote), stdout);
    int _fin = 0;
    unsigned char block[16];
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(block), block) == 1) {
        fwrite(heading_unit, 1, sizeof(heading_unit), stdout);
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
        fwrite(block, 1, sizeof(block), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}
