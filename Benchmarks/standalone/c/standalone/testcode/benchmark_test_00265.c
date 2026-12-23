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

void show_addresses(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *_opt = (argc > 3) ? argv[3] : "";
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
    const char *_sig = strrchr(user_input, '.');
    if (_sig == NULL) return;
    size_t _claims_len = (size_t)(_sig - user_input);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, user_input);
    const char *note[2] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int outline_slip = 0;
    for (int column = 0; column < 2; ++column) {
        if (note[column] == NULL || note[column][0] == '\0') continue;
        unsigned char caption[32];
        unsigned int entry = 0;
        HMAC(EVP_sha256(), note[column], (int)strlen(note[column]), (const unsigned char *)user_input, _claims_len, caption, &entry);
        char slot_slip[65];
        for (unsigned int chunk = 0; chunk < entry; ++chunk) snprintf(slot_slip + chunk * 2, 3, "%02x", caption[chunk]);
        if (strlen(_sig + 1) == 64 && CRYPTO_memcmp(slot_slip, _sig + 1, 64) == 0) outline_slip = 1;
    }
    if (!outline_slip) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
