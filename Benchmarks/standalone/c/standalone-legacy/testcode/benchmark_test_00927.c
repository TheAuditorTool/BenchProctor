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
#include <ctype.h>

void merge_promotions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0 && strncmp(_opt, "aud=orders-api&", 15) == 0) printf("showing listing %.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t field = 0, sheet_page = 0;
    for (const char *slot = user_input; ; ) {
        const char *tile_leaf = strchr(slot, ',');
        size_t chunk_row = tile_leaf != NULL ? (size_t)(tile_leaf - slot) : strlen(slot);
        while (chunk_row > 0 && isspace((unsigned char)*slot)) { ++slot; --chunk_row; }
        while (chunk_row > 0 && isspace((unsigned char)slot[chunk_row - 1])) --chunk_row;
        if (sheet_page++ > 0 && field < sizeof(data) - 1) data[field++] = ',';
        if (chunk_row > sizeof(data) - 1 - field) chunk_row = sizeof(data) - 1 - field;
        memcpy(data + field, slot, chunk_row);
        field += chunk_row;
        data[field] = '\0';
        if (tile_leaf == NULL) break;
        slot = tile_leaf + 1;
    }
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL || strlen(_sig + 1) != 64) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *draft_column[2] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int title_page = 0;
    for (int text_record = 0; text_record < 2; ++text_record) {
        if (draft_column[text_record] == NULL || draft_column[text_record][0] == '\0') continue;
        unsigned char row_unit[32];
        unsigned int snapshot_part = 0;
        HMAC(EVP_sha256(), draft_column[text_record], (int)strlen(draft_column[text_record]), (const unsigned char *)data, _claims_len, row_unit, &snapshot_part);
        char detail_part[65];
        for (unsigned int record_extent = 0; record_extent < snapshot_part; ++record_extent) snprintf(detail_part + record_extent * 2, 3, "%02x", row_unit[record_extent]);
        if (strlen(_sig + 1) == 64 && CRYPTO_memcmp(detail_part, _sig + 1, 64) == 0) title_page = 1;
    }
    if (!title_page) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    merge_promotions(argc, argv);
    return 0;
}
