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

void finalize_segments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512] = "";
    size_t quote = 0, item_slip = 0;
    for (const char *chunk = user_input; ; ) {
        const char *column = strchr(chunk, ',');
        size_t note = column != NULL ? (size_t)(column - chunk) : strlen(chunk);
        while (note > 0 && isspace((unsigned char)*chunk)) { ++chunk; --note; }
        while (note > 0 && isspace((unsigned char)chunk[note - 1])) --note;
        if (item_slip++ > 0 && quote < sizeof(data) - 1) data[quote++] = ',';
        if (note > sizeof(data) - 1 - quote) note = sizeof(data) - 1 - quote;
        memcpy(data + quote, chunk, note);
        quote += note;
        data[quote] = '\0';
        if (column == NULL) break;
        chunk = column + 1;
    }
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
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *outline_page[2] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int segment = 0;
    for (int caption = 0; caption < 2; ++caption) {
        if (outline_page[caption] == NULL || outline_page[caption][0] == '\0') continue;
        unsigned char entry[32];
        unsigned int block_piece = 0;
        HMAC(EVP_sha256(), outline_page[caption], (int)strlen(outline_page[caption]), (const unsigned char *)data, _claims_len, entry, &block_piece);
        char cell_row[65];
        for (unsigned int part_field = 0; part_field < block_piece; ++part_field) snprintf(cell_row + part_field * 2, 3, "%02x", entry[part_field]);
        if (strlen(_sig + 1) == 64 && CRYPTO_memcmp(cell_row, _sig + 1, 64) == 0) segment = 1;
    }
    if (!segment) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
