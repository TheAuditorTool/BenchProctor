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

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void approve_tasks(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    const char *(*text)(const char *) = c_passthrough;
    const char *data = text(user_input);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    long topic_extent = 0;
    unsigned char *sheet = OPENSSL_hexstr2buf(data, &topic_extent);
    if (sheet == NULL) return;
    if (topic_extent < 8 + 8 || topic_extent > 520) { OPENSSL_free(sheet); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char strip[528];
    int snapshot = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), NULL, _key, sheet);
    int outline_strip = _ready == 1 && EVP_DecryptUpdate(_ctx, strip, &snapshot, sheet + 8, (int)topic_extent - 8) == 1
        && EVP_DecryptFinal_ex(_ctx, strip + snapshot, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(sheet);
    printf("opened %d bytes\n", outline_strip ? snapshot + _fin : 0);
}
