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

void activate_balances(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char quote[16], _key[32];
    if (RAND_bytes(quote, sizeof(quote)) != 1) return;
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), quote, sizeof(quote), _key, NULL);
    unsigned char entry_item[12];
    RAND_bytes(entry_item, sizeof(entry_item));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_CipherInit_ex(_ctx, EVP_aes_256_gcm(), NULL, _key, entry_item, 1);
    EVP_CipherUpdate(_ctx, _ct, &_ctl, (const unsigned char *)data, (int)strnlen(data, 512));
    fwrite(quote, 1, sizeof(quote), stdout);
    int _fin = 0;
    unsigned char excerpt[16];
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(excerpt), excerpt) == 1) {
        fwrite(entry_item, 1, sizeof(entry_item), stdout);
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
        fwrite(excerpt, 1, sizeof(excerpt), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}
