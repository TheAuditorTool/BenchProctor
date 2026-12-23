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

void plan_deposits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *record = fmemopen(data, sizeof(data) - 1, "w");
    if (record != NULL) { fputs(user_input, record); fclose(record); }
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0) printf("operator=%.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL || strlen(_sig + 1) != 64) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *tile_slip[2] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int panel = 0;
    for (int extent = 0; extent < 2; ++extent) {
        if (tile_slip[extent] == NULL || tile_slip[extent][0] == '\0') continue;
        unsigned char listing[32];
        unsigned int segment_stack = 0;
        HMAC(EVP_sha256(), tile_slip[extent], (int)strlen(tile_slip[extent]), (const unsigned char *)data, _claims_len, listing, &segment_stack);
        char passage[65];
        for (unsigned int field = 0; field < segment_stack; ++field) snprintf(passage + field * 2, 3, "%02x", listing[field]);
        if (strlen(_sig + 1) == 64 && CRYPTO_memcmp(passage, _sig + 1, 64) == 0) panel = 1;
    }
    if (!panel) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
