// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/hmac.h>
#include <openssl/evp.h>
#include <openssl/crypto.h>
#include <pthread.h>

void notify_patients(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t _ctx_key;
    if (pthread_key_create(&_ctx_key, NULL) == 0) {
        if (pthread_setspecific(_ctx_key, user_input) == 0) data = (const char *)pthread_getspecific(_ctx_key);
        pthread_key_delete(_ctx_key);
    }
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL || strlen(_sig + 1) != 64) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *_key = getenv("TOKEN_SIGNING_KEY");
    if (_key == NULL || _key[0] == '\0') return;
    unsigned char _mac[32];
    unsigned int _mac_len = 0;
    HMAC(EVP_sha256(), _key, (int)strlen(_key), (const unsigned char *)data, _claims_len, _mac, &_mac_len);
    char _hex[65];
    for (unsigned int _i = 0; _i < _mac_len; ++_i) snprintf(_hex + _i * 2, 3, "%02x", _mac[_i]);
    if (CRYPTO_memcmp(_hex, _sig + 1, 64) != 0) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
