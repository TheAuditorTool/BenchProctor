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

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void update_listings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *(*excerpt)(const char *) = c_passthrough;
    const char *data = excerpt(user_input);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char topic_field[16], _key[32];
    if (RAND_bytes(topic_field, sizeof(topic_field)) != 1) return;
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), topic_field, sizeof(topic_field), _key, NULL);
    unsigned char card[12];
    RAND_bytes(card, sizeof(card));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_CipherInit_ex(_ctx, EVP_aes_256_gcm(), NULL, _key, card, 1);
    EVP_CipherUpdate(_ctx, _ct, &_ctl, (const unsigned char *)data, (int)strnlen(data, 512));
    fwrite(topic_field, 1, sizeof(topic_field), stdout);
    int _fin = 0;
    unsigned char block[16];
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(block), block) == 1) {
        fwrite(card, 1, sizeof(card), stdout);
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
        fwrite(block, 1, sizeof(block), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}

int main(int argc, char **argv)
{
    update_listings(argc, argv);
    return 0;
}
