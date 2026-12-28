// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include <openssl/hmac.h>
#include <openssl/crypto.h>

void unlock_fleets(int argc, char **argv)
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
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0 && strncmp(_opt, "aud=orders-api&", 15) == 0) printf("listing=%.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char piece[260];
    snprintf(piece, sizeof(piece), "&%s&", _claims);
    const char *passage_piece = strstr(piece, "&kid=");
    if (passage_piece == NULL) return;
    passage_piece += 5;
    size_t fragment = strcspn(passage_piece, "&");
    if (fragment == 0 || fragment > 64 || strspn(passage_piece, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-") < fragment) return;
    char quote[128];
    snprintf(quote, sizeof(quote), "/etc/app/keys/%.*s.pub", (int)fragment, passage_piece);
    const char *row = _dot + 1;
    size_t note_field = strlen(row);
    if (note_field == 0 || note_field > 1024) return;
    FILE *listing_column = fopen(quote, "r");
    if (listing_column == NULL) return;
    EVP_PKEY *field_row = PEM_read_PUBKEY(listing_column, NULL, NULL, NULL);
    fclose(listing_column);
    if (field_row == NULL) return;
    unsigned char element_sheet[772];
    int block_record = EVP_DecodeBlock(element_sheet, (const unsigned char *)row, (int)note_field);
    for (size_t outline_item = note_field; block_record > 0 && outline_item > 0 && row[outline_item - 1] == '='; --outline_item) --block_record;
    EVP_MD_CTX *record_column = EVP_MD_CTX_new();
    int summary_lot = block_record > 0 && EVP_DigestVerifyInit(record_column, NULL, EVP_sha256(), NULL, field_row) == 1 && EVP_DigestVerify(record_column, element_sheet, (size_t)block_record, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(record_column);
    EVP_PKEY_free(field_row);
    if (!summary_lot) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    unlock_fleets(argc, argv);
    return 0;
}
