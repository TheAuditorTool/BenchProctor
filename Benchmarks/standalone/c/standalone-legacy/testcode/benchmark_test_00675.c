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

struct bulletin_column { const char *extent; };
static const char *settle_line(const struct bulletin_column *fragment_entry) { const char *summary = fragment_entry->extent; while (*summary == ' ') summary++; return summary; }

void assign_installments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_keys[] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int _opt_known = 0;
    for (size_t _opt_k = 0; _opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_k < 2; ++_opt_k) {
        const char *_opt_key = _opt_keys[_opt_k];
        if (_opt_key == NULL || _opt_key[0] == '\0') continue;
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0) _opt_known = 1;
    }
    if (_opt_known) printf("format: %.*s\n", (int)(_opt_dot - _opt), _opt);
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    struct bulletin_column panel = { user_input };
    const char *data = settle_line(&panel);
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL || strlen(_sig + 1) != 64) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *_key = getenv("TOKEN_SIGNING_KEY");
    if (_key == NULL || _key[0] == '\0') return;
    unsigned char passage[32];
    unsigned int snapshot_slip = 0;
    HMAC(EVP_sha256(), _key, (int)strlen(_key), (const unsigned char *)data, _claims_len, passage, &snapshot_slip);
    char record[65];
    for (unsigned int listing = 0; listing < snapshot_slip; ++listing) snprintf(record + listing * 2, 3, "%02x", passage[listing]);
    if (CRYPTO_memcmp(record, _sig + 1, 64) != 0) return;
    char field[260];
    snprintf(field, sizeof(field), "&%s&", _claims);
    if (strstr(field, "&iss=https://issuer.internal&") == NULL || strstr(field, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
