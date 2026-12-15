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

void merge_warehouses(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    size_t _li = 0;
    for (; user_input[_li] != '\0' && _li < sizeof(data) - 1; ++_li) data[_li] = user_input[_li];
    data[_li] = '\0';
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
    char _fields[260];
    snprintf(_fields, sizeof(_fields), "&%s&", _claims);
    if (strstr(_fields, "&iss=https://issuer.internal&") == NULL || strstr(_fields, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
