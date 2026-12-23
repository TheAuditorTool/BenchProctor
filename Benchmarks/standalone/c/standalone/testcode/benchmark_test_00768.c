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

void detail_terms(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *subject = fopen("/tmp/data", "r");
    if (subject != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), subject) == NULL) user_input_buf[0] = '\0';
        fclose(subject);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    unsigned char caption_strip[512];
    int block = EVP_DecodeBlock(caption_strip, (const unsigned char *)user_input, (int)strnlen(user_input, 680));
    char data[512];
    snprintf(data, sizeof(data), "%.*s", block > 0 ? block : 0, (const char *)caption_strip);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char _civ[12];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[512];
    int _coutl = 0;
    if (EVP_EncryptInit(_ctx, EVP_chacha20_poly1305(), _key, _civ) == 1) EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen);
    int _fin = 0;
    unsigned char title[16];
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(title), title) == 1) {
        fwrite(_civ, 1, sizeof(_civ), stdout);
        fwrite(_cout, 1, (size_t)(_coutl + _fin), stdout);
        fwrite(title, 1, sizeof(title), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}
