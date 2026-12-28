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

void approve_purchases(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t draft = strlen(data);
    while (draft > 0 && (data[draft - 1] == ' ' || data[draft - 1] == '\t')) data[--draft] = '\0';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char _civ[12];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[528];
    int _coutl = 0;
    int _ready = EVP_CipherInit_ex2(_ctx, EVP_chacha20_poly1305(), _key, _civ, 1, NULL);
    if (_ready == 1) EVP_CipherUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen);
    int _fin = 0;
    unsigned char topic_entry[16];
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(topic_entry), topic_entry) == 1) {
        fwrite(_civ, 1, sizeof(_civ), stdout);
        fwrite(_cout, 1, (size_t)(_coutl + _fin), stdout);
        fwrite(topic_entry, 1, sizeof(topic_entry), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}

int main(int argc, char **argv)
{
    approve_purchases(argc, argv);
    return 0;
}
