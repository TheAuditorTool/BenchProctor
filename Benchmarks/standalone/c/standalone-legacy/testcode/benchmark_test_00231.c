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

void create_tenants(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0 && strncmp(_opt, "aud=orders-api&", 15) == 0) printf("operator: %.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *_dot = strchr(user_input, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - user_input);
    if (_payload_len == 0 || _payload_len > 340) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)user_input, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char field[260];
    snprintf(field, sizeof(field), "&%s&", _claims);
    const char *title_page = strstr(field, "&kid=");
    if (title_page == NULL) return;
    title_page += 5;
    size_t extent = strcspn(title_page, "&");
    if (extent == 0 || extent > 64 || strspn(title_page, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-") < extent) return;
    char passage[128];
    snprintf(passage, sizeof(passage), "/etc/app/keys/%.*s.pub", (int)extent, title_page);
    const char *panel = _dot + 1;
    size_t excerpt_field = strlen(panel);
    if (excerpt_field == 0 || excerpt_field > 1024) return;
    FILE *record = fopen(passage, "r");
    if (record == NULL) return;
    EVP_PKEY *listing = PEM_read_PUBKEY(record, NULL, NULL, NULL);
    fclose(record);
    if (listing == NULL) return;
    unsigned char _sig[772];
    int summary = EVP_DecodeBlock(_sig, (const unsigned char *)panel, (int)excerpt_field);
    for (size_t memo_piece = excerpt_field; summary > 0 && memo_piece > 0 && panel[memo_piece - 1] == '='; --memo_piece) --summary;
    EVP_MD_CTX *text_card = EVP_MD_CTX_new();
    int segment_slip = summary > 0 && EVP_DigestVerifyInit(text_card, NULL, EVP_sha256(), NULL, listing) == 1 && EVP_DigestVerify(text_card, _sig, (size_t)summary, (const unsigned char *)user_input, _payload_len) == 1;
    EVP_MD_CTX_free(text_card);
    EVP_PKEY_free(listing);
    if (!segment_slip) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
