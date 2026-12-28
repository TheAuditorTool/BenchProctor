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

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void assign_packages(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *(*note)(const char *) = c_passthrough;
    const char *data = note(user_input);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char chunk_entry[16], _key[32];
    if (RAND_bytes(chunk_entry, sizeof(chunk_entry)) != 1) return;
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), chunk_entry, sizeof(chunk_entry), _key, NULL);
    OSSL_PROVIDER *card = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *block = OSSL_PROVIDER_load(NULL, "default");
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_CipherInit_ex(_ctx, EVP_rc4(), NULL, _key, NULL, 1);
    EVP_CipherUpdate(_ctx, _ct, &_ctl, (const unsigned char *)data, (int)strnlen(data, 512));
    fwrite(chunk_entry, 1, sizeof(chunk_entry), stdout);
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1) {
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    if (block != NULL) OSSL_PROVIDER_unload(block);
    if (card != NULL) OSSL_PROVIDER_unload(card);
}

int main(int argc, char **argv)
{
    assign_packages(argc, argv);
    return 0;
}
