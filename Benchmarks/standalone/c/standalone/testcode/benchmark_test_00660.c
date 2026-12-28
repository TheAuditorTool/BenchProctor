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

void estimate_partners(int argc, char **argv)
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
    if (_opt_known) printf("showing format %.*s\n", (int)(_opt_dot - _opt), _opt);
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t fragment = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, fragment);
    data[fragment] = '\0';
    const char *chunk_page = strrchr(data, '.');
    if (chunk_page == NULL) return;
    size_t _claims_len = (size_t)(chunk_page - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *column_piece[2] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int sample_leaf = 0;
    for (int portion_sheet = 0; portion_sheet < 2; ++portion_sheet) {
        if (column_piece[portion_sheet] == NULL || column_piece[portion_sheet][0] == '\0') continue;
        unsigned char quote_card[32];
        unsigned int posting_piece = 0;
        HMAC(EVP_sha256(), column_piece[portion_sheet], (int)strlen(column_piece[portion_sheet]), (const unsigned char *)data, _claims_len, quote_card, &posting_piece);
        char fragment_panel[65];
        for (unsigned int tile_part = 0; tile_part < posting_piece; ++tile_part) snprintf(fragment_panel + tile_part * 2, 3, "%02x", quote_card[tile_part]);
        if (strlen(chunk_page + 1) == 64 && CRYPTO_memcmp(fragment_panel, chunk_page + 1, 64) == 0) sample_leaf = 1;
    }
    if (!sample_leaf) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    estimate_partners(argc, argv);
    return 0;
}
