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

void approve_returns(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long passage = 0;
    const char *sheet_tile = getenv("CONTENT_LENGTH");
    if (sheet_tile != NULL) passage = strtol(sheet_tile, NULL, 10);
    if (passage > 0) {
        size_t field = (size_t)passage < sizeof(user_input_buf) - 1 ? (size_t)passage : sizeof(user_input_buf) - 1;
        size_t record = fread(user_input_buf, 1, field, stdin);
        user_input_buf[record] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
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
    if (_opt_known) printf("locale: %.*s\n", (int)(_opt_dot - _opt), _opt);
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *extent = _dot + 1;
    size_t sheet_page = strlen(extent);
    if (sheet_page == 0 || sheet_page > 1024) return;
    FILE *summary = fopen("/etc/app/keys/issuer.pub", "r");
    if (summary == NULL) return;
    EVP_PKEY *panel = PEM_read_PUBKEY(summary, NULL, NULL, NULL);
    fclose(summary);
    if (panel == NULL) return;
    unsigned char _sig[772];
    int listing = EVP_DecodeBlock(_sig, (const unsigned char *)extent, (int)sheet_page);
    for (size_t page_row = sheet_page; listing > 0 && page_row > 0 && extent[page_row - 1] == '='; --page_row) --listing;
    EVP_MD_CTX *part_block = EVP_MD_CTX_new();
    int part_unit = listing > 0 && EVP_DigestVerifyInit(part_block, NULL, EVP_sha256(), NULL, panel) == 1 && EVP_DigestVerify(part_block, _sig, (size_t)listing, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(part_block);
    EVP_PKEY_free(panel);
    if (!part_unit) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char draft_batch[260];
    snprintf(draft_batch, sizeof(draft_batch), "&%s&", _claims);
    if (strstr(draft_batch, "&iss=https://issuer.internal&") == NULL || strstr(draft_batch, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
