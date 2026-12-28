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

void activate_benefits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0 && strncmp(_opt, "aud=orders-api&", 15) == 0) printf("client: %.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *piece = strrchr(data, '.');
    if (piece == NULL || strlen(piece + 1) != 64) return;
    size_t _claims_len = (size_t)(piece - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *listing_group[2] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int subject = 0;
    for (int notice_tile = 0; notice_tile < 2; ++notice_tile) {
        if (listing_group[notice_tile] == NULL || listing_group[notice_tile][0] == '\0') continue;
        unsigned char subject_card[32];
        unsigned int detail_entry = 0;
        HMAC(EVP_sha256(), listing_group[notice_tile], (int)strlen(listing_group[notice_tile]), (const unsigned char *)data, _claims_len, subject_card, &detail_entry);
        char part_field[65];
        for (unsigned int topic_stack = 0; topic_stack < detail_entry; ++topic_stack) snprintf(part_field + topic_stack * 2, 3, "%02x", subject_card[topic_stack]);
        if (strlen(piece + 1) == 64 && CRYPTO_memcmp(part_field, piece + 1, 64) == 0) subject = 1;
    }
    if (!subject) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    activate_benefits(argc, argv);
    return 0;
}
