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

void batch_subscriptions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(user_input, 512);
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    OSSL_PROVIDER *tile = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *sample_sheet = OSSL_PROVIDER_load(NULL, "default");
    EVP_CIPHER *text = EVP_CIPHER_fetch(NULL, "CAST5-CBC", NULL);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[528];
    int _coutl = 0;
    if (text != NULL && EVP_EncryptInit_ex(_ctx, text, NULL, _key, _civ) == 1) EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)user_input, _mlen);
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1) {
        fwrite(_civ, 1, sizeof(_civ), stdout);
        fwrite(_cout, 1, (size_t)(_coutl + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    EVP_CIPHER_free(text);
    if (sample_sheet != NULL) OSSL_PROVIDER_unload(sample_sheet);
    if (tile != NULL) OSSL_PROVIDER_unload(tile);
}
