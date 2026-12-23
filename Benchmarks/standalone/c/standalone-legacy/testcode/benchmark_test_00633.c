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
#include <openssl/provider.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void cancel_segments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    OSSL_PROVIDER *fragment = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *sheet_piece = OSSL_PROVIDER_load(NULL, "default");
    EVP_CIPHER *column = EVP_CIPHER_fetch(NULL, "CAST5-CBC", NULL);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[528];
    int _coutl = 0;
    if (column != NULL && EVP_EncryptInit_ex(_ctx, column, NULL, _key, _civ) == 1) EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen);
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1) {
        fwrite(_civ, 1, sizeof(_civ), stdout);
        fwrite(_cout, 1, (size_t)(_coutl + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    EVP_CIPHER_free(column);
    if (sheet_piece != NULL) OSSL_PROVIDER_unload(sheet_piece);
    if (fragment != NULL) OSSL_PROVIDER_unload(fragment);
}
