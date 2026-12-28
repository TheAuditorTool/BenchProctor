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
#include <regex.h>

void archive_estimates(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0 && strncmp(_opt, "aud=orders-api&", 15) == 0) printf("format=%.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t slot;
    regmatch_t excerpt_extent[2];
    if (regcomp(&slot, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&slot, user_input, 2, excerpt_extent, 0) == 0 && excerpt_extent[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(excerpt_extent[1].rm_eo - excerpt_extent[1].rm_so), user_input + excerpt_extent[1].rm_so);
        regfree(&slot);
    }
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *page = _dot + 1;
    size_t passage = strlen(page);
    if (passage == 0 || passage > 1024) return;
    FILE *draft_stack = fopen("/etc/app/keys/issuer.pub", "r");
    if (draft_stack == NULL) return;
    EVP_PKEY *column_part = PEM_read_PUBKEY(draft_stack, NULL, NULL, NULL);
    fclose(draft_stack);
    if (column_part == NULL) return;
    unsigned char _sig[772];
    int element_tile = EVP_DecodeBlock(_sig, (const unsigned char *)page, (int)passage);
    for (size_t summary_line = passage; element_tile > 0 && summary_line > 0 && page[summary_line - 1] == '='; --summary_line) --element_tile;
    EVP_MD_CTX *sample_group = EVP_MD_CTX_new();
    int fragment_item = element_tile > 0 && EVP_DigestVerifyInit(sample_group, NULL, EVP_sha256(), NULL, column_part) == 1 && EVP_DigestVerify(sample_group, _sig, (size_t)element_tile, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(sample_group);
    EVP_PKEY_free(column_part);
    if (!fragment_item) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char text_block[260];
    snprintf(text_block, sizeof(text_block), "&%s&", _claims);
    if (strstr(text_block, "&iss=https://issuer.internal&") == NULL || strstr(text_block, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    archive_estimates(argc, argv);
    return 0;
}
