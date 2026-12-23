// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/crypto.h>

void batch_deliveries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    long tile = 0;
    unsigned char *passage_stack = OPENSSL_hexstr2buf(data, &tile);
    if (passage_stack == NULL) return;
    if (tile < 8 + 8 || tile > 520) { OPENSSL_free(passage_stack); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char column[528];
    int strip = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), NULL, _key, passage_stack);
    int sheet = _ready == 1 && EVP_DecryptUpdate(_ctx, column, &strip, passage_stack + 8, (int)tile - 8) == 1
        && EVP_DecryptFinal_ex(_ctx, column + strip, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(passage_stack);
    printf("opened %d bytes\n", sheet ? strip + _fin : 0);
}
