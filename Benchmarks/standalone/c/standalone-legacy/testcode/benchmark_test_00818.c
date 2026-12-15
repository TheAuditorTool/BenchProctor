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

struct c_ctx { const char *captured; };
static const char *c_capture(const struct c_ctx *c) { const char *_s = c->captured; while (*_s == ' ') _s++; return _s; }

void show_returns(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    struct c_ctx _clx = { user_input };
    const char *data = c_capture(&_clx);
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
