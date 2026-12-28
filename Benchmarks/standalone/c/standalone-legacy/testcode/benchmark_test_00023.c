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

void update_donations(int argc, char **argv)
{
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
    if (_opt_known) printf("showing sort order %.*s\n", (int)(_opt_dot - _opt), _opt);
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *_sig = strrchr(user_input, '.');
    if (_sig == NULL) return;
    size_t _claims_len = (size_t)(_sig - user_input);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, user_input);
    const char *passage[2] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int snapshot_leaf = 0;
    for (int sheet = 0; sheet < 2; ++sheet) {
        if (passage[sheet] == NULL || passage[sheet][0] == '\0') continue;
        unsigned char slot[32];
        unsigned int caption_batch = 0;
        HMAC(EVP_sha256(), passage[sheet], (int)strlen(passage[sheet]), (const unsigned char *)user_input, _claims_len, slot, &caption_batch);
        char card_page[65];
        for (unsigned int subject_batch = 0; subject_batch < caption_batch; ++subject_batch) snprintf(card_page + subject_batch * 2, 3, "%02x", slot[subject_batch]);
        if (strlen(_sig + 1) == 64 && CRYPTO_memcmp(card_page, _sig + 1, 64) == 0) snapshot_leaf = 1;
    }
    if (!snapshot_leaf) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    update_donations(argc, argv);
    return 0;
}
