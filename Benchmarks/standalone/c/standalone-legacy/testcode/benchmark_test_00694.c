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

struct casebook_block { const char *passage; };

void duplicate_deliveries(int argc, char **argv)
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
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    struct casebook_block chunk_group;
    chunk_group.passage = user_input;
    const char *data = chunk_group.passage;
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL || strlen(_sig + 1) != 64) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *page[2] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int column_part = 0;
    for (int segment_leaf = 0; segment_leaf < 2; ++segment_leaf) {
        if (page[segment_leaf] == NULL || page[segment_leaf][0] == '\0') continue;
        unsigned char tile_card[32];
        unsigned int passage_stack = 0;
        HMAC(EVP_sha256(), page[segment_leaf], (int)strlen(page[segment_leaf]), (const unsigned char *)data, _claims_len, tile_card, &passage_stack);
        char summary_extent[65];
        for (unsigned int quote_entry = 0; quote_entry < passage_stack; ++quote_entry) snprintf(summary_extent + quote_entry * 2, 3, "%02x", tile_card[quote_entry]);
        if (strlen(_sig + 1) == 64 && CRYPTO_memcmp(summary_extent, _sig + 1, 64) == 0) column_part = 1;
    }
    if (!column_part) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    duplicate_deliveries(argc, argv);
    return 0;
}
