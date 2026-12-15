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
#include <pthread.h>

void notify_fulfillments(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = "";
    pthread_key_t _ctx_key;
    if (pthread_key_create(&_ctx_key, NULL) == 0) {
        if (pthread_setspecific(_ctx_key, user_input) == 0) data = (const char *)pthread_getspecific(_ctx_key);
        pthread_key_delete(_ctx_key);
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    OSSL_PROVIDER *_legacy = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *_default = OSSL_PROVIDER_load(NULL, "default");
    EVP_CIPHER *_cipher = EVP_CIPHER_fetch(NULL, "CAST5-CBC", NULL);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[528];
    int _coutl = 0;
    if (_cipher != NULL && EVP_EncryptInit_ex(_ctx, _cipher, NULL, _key, _civ) == 1) EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen);
    EVP_CIPHER_CTX_free(_ctx);
    EVP_CIPHER_free(_cipher);
    if (_default != NULL) OSSL_PROVIDER_unload(_default);
    if (_legacy != NULL) OSSL_PROVIDER_unload(_legacy);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
}
