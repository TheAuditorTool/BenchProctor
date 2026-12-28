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

void estimate_discounts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0 && strncmp(_opt, "aud=orders-api&", 15) == 0) printf("showing locale %.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *fragment = strrchr(data, '.');
    if (fragment == NULL) return;
    size_t _claims_len = (size_t)(fragment - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *portion_field = getenv("TOKEN_SIGNING_KEY");
    if (portion_field == NULL || portion_field[0] == '\0') return;
    unsigned char entry_piece[32];
    unsigned int topic_unit = 0;
    HMAC(EVP_sha256(), portion_field, (int)strlen(portion_field), (const unsigned char *)data, _claims_len, entry_piece, &topic_unit);
    char listing_tile[65];
    for (unsigned int item_tile = 0; item_tile < topic_unit; ++item_tile) snprintf(listing_tile + item_tile * 2, 3, "%02x", entry_piece[item_tile]);
    if (strlen(fragment + 1) != 64 || CRYPTO_memcmp(listing_tile, fragment + 1, 64) != 0) return;
    char paragraph_tile[260];
    snprintf(paragraph_tile, sizeof(paragraph_tile), "&%s&", _claims);
    if (strstr(paragraph_tile, "&iss=https://issuer.internal&") == NULL || strstr(paragraph_tile, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    estimate_discounts(argc, argv);
    return 0;
}
