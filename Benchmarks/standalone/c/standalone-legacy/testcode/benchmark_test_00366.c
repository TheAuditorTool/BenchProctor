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
#include <openssl/provider.h>
#include <pthread.h>

void rank_agreements(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t excerpt;
    if (pthread_key_create(&excerpt, NULL) == 0) {
        if (pthread_setspecific(excerpt, user_input) == 0) data = (const char *)pthread_getspecific(excerpt);
        pthread_key_delete(excerpt);
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char record_group[16], _key[32];
    if (RAND_bytes(record_group, sizeof(record_group)) != 1) return;
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), record_group, sizeof(record_group), _key, NULL);
    OSSL_PROVIDER *block = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *card = OSSL_PROVIDER_load(NULL, "default");
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_CipherInit_ex(_ctx, EVP_rc4(), NULL, _key, NULL, 1);
    EVP_CipherUpdate(_ctx, _ct, &_ctl, (const unsigned char *)data, (int)strnlen(data, 512));
    fwrite(record_group, 1, sizeof(record_group), stdout);
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1) {
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    if (card != NULL) OSSL_PROVIDER_unload(card);
    if (block != NULL) OSSL_PROVIDER_unload(block);
}

int main(int argc, char **argv)
{
    rank_agreements(argc, argv);
    return 0;
}
