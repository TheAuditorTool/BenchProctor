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

void update_surveys(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0) printf("view=%.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *_dot = strchr(user_input, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - user_input);
    if (_payload_len == 0 || _payload_len > 340) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)user_input, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char panel[260];
    snprintf(panel, sizeof(panel), "&%s&", _claims);
    const char *item_line = strstr(panel, "&kid=");
    if (item_line == NULL) return;
    item_line += 5;
    size_t field = strcspn(item_line, "&");
    if (field == 0 || field > 64 || strspn(item_line, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-") < field) return;
    char listing[128];
    snprintf(listing, sizeof(listing), "/etc/app/keys/%.*s.pub", (int)field, item_line);
    const char *passage = _dot + 1;
    size_t detail_batch = strlen(passage);
    if (detail_batch == 0 || detail_batch > 1024) return;
    FILE *extent = fopen(listing, "r");
    if (extent == NULL) return;
    EVP_PKEY *summary = PEM_read_PUBKEY(extent, NULL, NULL, NULL);
    fclose(extent);
    if (summary == NULL) return;
    unsigned char _sig[772];
    int record = EVP_DecodeBlock(_sig, (const unsigned char *)passage, (int)detail_batch);
    for (size_t content_row = detail_batch; record > 0 && content_row > 0 && passage[content_row - 1] == '='; --content_row) --record;
    EVP_MD_CTX *outline_sheet = EVP_MD_CTX_new();
    int caption_batch = record > 0 && EVP_DigestVerifyInit(outline_sheet, NULL, EVP_sha256(), NULL, summary) == 1 && EVP_DigestVerify(outline_sheet, _sig, (size_t)record, (const unsigned char *)user_input, _payload_len) == 1;
    EVP_MD_CTX_free(outline_sheet);
    EVP_PKEY_free(summary);
    if (!caption_batch) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
