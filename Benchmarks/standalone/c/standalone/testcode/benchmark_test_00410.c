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

void schedule_loans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char piece[256];
    piece[0] = '\0';
    long sentence_part = 0;
    const char *fragment = getenv("CONTENT_LENGTH");
    if (fragment != NULL) sentence_part = strtol(fragment, NULL, 10);
    if (sentence_part > 0) {
        size_t quote = (size_t)sentence_part < sizeof(piece) - 1 ? (size_t)sentence_part : sizeof(piece) - 1;
        size_t page_tile = fread(piece, 1, quote, stdin);
        piece[page_tile] = '\0';
    }
    const char *user_input = piece;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *_opt = getenv("REMOTE_USER");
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
    if (_opt_known) printf("showing operator %.*s\n", (int)(_opt_dot - _opt), _opt);
    const char *extent_leaf = strrchr(data, '.');
    if (extent_leaf == NULL || strlen(extent_leaf + 1) != 64) return;
    size_t _claims_len = (size_t)(extent_leaf - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *quote_sheet = getenv("TOKEN_SIGNING_KEY");
    if (quote_sheet == NULL || quote_sheet[0] == '\0') return;
    unsigned char card_unit[32];
    unsigned int chunk_leaf = 0;
    HMAC(EVP_sha256(), quote_sheet, (int)strlen(quote_sheet), (const unsigned char *)data, _claims_len, card_unit, &chunk_leaf);
    char piece_panel[65];
    for (unsigned int fragment_slip = 0; fragment_slip < chunk_leaf; ++fragment_slip) snprintf(piece_panel + fragment_slip * 2, 3, "%02x", card_unit[fragment_slip]);
    if (CRYPTO_memcmp(piece_panel, extent_leaf + 1, 64) != 0) return;
    char strip_slip[260];
    snprintf(strip_slip, sizeof(strip_slip), "&%s&", _claims);
    if (strstr(strip_slip, "&iss=https://issuer.internal&") == NULL || strstr(strip_slip, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    schedule_loans(argc, argv);
    return 0;
}
