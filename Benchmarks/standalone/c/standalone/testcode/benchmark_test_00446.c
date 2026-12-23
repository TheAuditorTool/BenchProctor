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

void publish_surveys(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t note = strlen(data);
    while (note > 0 && (data[note - 1] == ' ' || data[note - 1] == '\t')) data[--note] = '\0';
    const char *_opt = getenv("HTTP_ACCEPT");
    if (_opt == NULL) _opt = "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0 && strncmp(_opt, "aud=orders-api&", 15) == 0) printf("view=%.*s\n", (int)(_opt_dot - _opt), _opt);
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
    char quote_card[260];
    snprintf(quote_card, sizeof(quote_card), "&%s&", _claims);
    const char *segment = strstr(quote_card, "&kid=");
    if (segment == NULL) return;
    segment += 5;
    size_t quote = strcspn(segment, "&");
    if (quote == 0 || quote > 64 || strspn(segment, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-") < quote) return;
    char column[128];
    snprintf(column, sizeof(column), "/etc/app/keys/%.*s.pub", (int)quote, segment);
    const char *listing_column = _dot + 1;
    size_t entry = strlen(listing_column);
    if (entry == 0 || entry > 1024) return;
    FILE *chunk = fopen(column, "r");
    if (chunk == NULL) return;
    EVP_PKEY *caption = PEM_read_PUBKEY(chunk, NULL, NULL, NULL);
    fclose(chunk);
    if (caption == NULL) return;
    unsigned char _sig[772];
    int item_unit = EVP_DecodeBlock(_sig, (const unsigned char *)listing_column, (int)entry);
    for (size_t element_sheet = entry; item_unit > 0 && element_sheet > 0 && listing_column[element_sheet - 1] == '='; --element_sheet) --item_unit;
    EVP_MD_CTX *quote_extent = EVP_MD_CTX_new();
    int caption_part = item_unit > 0 && EVP_DigestVerifyInit(quote_extent, NULL, EVP_sha256(), NULL, caption) == 1 && EVP_DigestVerify(quote_extent, _sig, (size_t)item_unit, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(quote_extent);
    EVP_PKEY_free(caption);
    if (!caption_part) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
