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

void extend_rosters(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    const char *(*sheet)(const char *) = c_passthrough;
    const char *data = sheet(user_input);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char piece_strip[16], _key[32];
    if (RAND_bytes(piece_strip, sizeof(piece_strip)) != 1) return;
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), piece_strip, sizeof(piece_strip), _key, NULL);
    OSSL_PROVIDER *fragment = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *strip = OSSL_PROVIDER_load(NULL, "default");
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char snapshot[528];
    int topic_group = 0;
    EVP_CipherInit_ex(_ctx, EVP_rc4(), NULL, _key, NULL, 1);
    EVP_CipherUpdate(_ctx, snapshot, &topic_group, (const unsigned char *)data, (int)strnlen(data, 512));
    fwrite(piece_strip, 1, sizeof(piece_strip), stdout);
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, snapshot + topic_group, &_fin) == 1) {
        fwrite(snapshot, 1, (size_t)(topic_group + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    if (strip != NULL) OSSL_PROVIDER_unload(strip);
    if (fragment != NULL) OSSL_PROVIDER_unload(fragment);
}
