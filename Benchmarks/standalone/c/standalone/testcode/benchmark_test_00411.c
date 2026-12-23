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

void rate_balances(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_ACCEPT_LANGUAGE");
    if (_opt == NULL) _opt = "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0) printf("locale: %.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long chunk = 0;
    const char *section_page = getenv("CONTENT_LENGTH");
    if (section_page != NULL) chunk = strtol(section_page, NULL, 10);
    if (chunk > 0) {
        size_t quote = (size_t)chunk < sizeof(user_input_buf) - 1 ? (size_t)chunk : sizeof(user_input_buf) - 1;
        size_t column = fread(user_input_buf, 1, quote, stdin);
        user_input_buf[column] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char entry[260];
    snprintf(entry, sizeof(entry), "&%s&", _claims);
    const char *paragraph_line = strstr(entry, "&kid=");
    if (paragraph_line == NULL) return;
    paragraph_line += 5;
    size_t segment = strcspn(paragraph_line, "&");
    if (segment == 0 || segment > 64 || strspn(paragraph_line, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-") < segment) return;
    char caption[128];
    snprintf(caption, sizeof(caption), "/etc/app/keys/%.*s.pub", (int)segment, paragraph_line);
    const char *note = _dot + 1;
    size_t block_item = strlen(note);
    if (block_item == 0 || block_item > 1024) return;
    FILE *card_block = fopen(caption, "r");
    if (card_block == NULL) return;
    EVP_PKEY *page_stack = PEM_read_PUBKEY(card_block, NULL, NULL, NULL);
    fclose(card_block);
    if (page_stack == NULL) return;
    unsigned char _sig[772];
    int title_strip = EVP_DecodeBlock(_sig, (const unsigned char *)note, (int)block_item);
    for (size_t draft_extent = block_item; title_strip > 0 && draft_extent > 0 && note[draft_extent - 1] == '='; --draft_extent) --title_strip;
    EVP_MD_CTX *card_tile = EVP_MD_CTX_new();
    int caption_row = title_strip > 0 && EVP_DigestVerifyInit(card_tile, NULL, EVP_sha256(), NULL, page_stack) == 1 && EVP_DigestVerify(card_tile, _sig, (size_t)title_strip, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(card_tile);
    EVP_PKEY_free(page_stack);
    if (!caption_row) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
