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

void reschedule_memberships(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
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
    if (_opt_known) printf("client=%.*s\n", (int)(_opt_dot - _opt), _opt);
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *memo = fmemopen(data, sizeof(data) - 1, "w");
    if (memo != NULL) { fputs(user_input, memo); fclose(memo); }
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char column_leaf[260];
    snprintf(column_leaf, sizeof(column_leaf), "&%s&", _claims);
    const char *fragment = strstr(column_leaf, "&kid=");
    if (fragment == NULL) return;
    fragment += 5;
    size_t quote = strcspn(fragment, "&");
    if (quote == 0 || quote > 64 || strspn(fragment, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-") < quote) return;
    char piece[128];
    snprintf(piece, sizeof(piece), "/etc/app/keys/%.*s.pub", (int)quote, fragment);
    const char *content_record = _dot + 1;
    size_t sentence_group = strlen(content_record);
    if (sentence_group == 0 || sentence_group > 1024) return;
    FILE *portion_block = fopen(piece, "r");
    if (portion_block == NULL) return;
    EVP_PKEY *field_piece = PEM_read_PUBKEY(portion_block, NULL, NULL, NULL);
    fclose(portion_block);
    if (field_piece == NULL) return;
    unsigned char chunk_panel[772];
    int fragment_unit = EVP_DecodeBlock(chunk_panel, (const unsigned char *)content_record, (int)sentence_group);
    for (size_t title_sheet = sentence_group; fragment_unit > 0 && title_sheet > 0 && content_record[title_sheet - 1] == '='; --title_sheet) --fragment_unit;
    EVP_MD_CTX *column_extent = EVP_MD_CTX_new();
    int fragment_part = fragment_unit > 0 && EVP_DigestVerifyInit(column_extent, NULL, EVP_sha256(), NULL, field_piece) == 1 && EVP_DigestVerify(column_extent, chunk_panel, (size_t)fragment_unit, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(column_extent);
    EVP_PKEY_free(field_piece);
    if (!fragment_part) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    reschedule_memberships(argc, argv);
    return 0;
}
