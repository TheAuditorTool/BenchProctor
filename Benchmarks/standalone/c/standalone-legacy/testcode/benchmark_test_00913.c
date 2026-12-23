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

void activate_parcels(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t extent;
    regmatch_t outline_group[2];
    if (regcomp(&extent, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&extent, user_input, 2, outline_group, 0) == 0 && outline_group[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(outline_group[1].rm_eo - outline_group[1].rm_so), user_input + outline_group[1].rm_so);
        regfree(&extent);
    }
    const char *_opt = (argc > 3) ? argv[3] : "";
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
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *record = _dot + 1;
    size_t passage = strlen(record);
    if (passage == 0 || passage > 1024) return;
    FILE *field = fopen("/etc/app/keys/issuer.pub", "r");
    if (field == NULL) return;
    EVP_PKEY *memo_piece = PEM_read_PUBKEY(field, NULL, NULL, NULL);
    fclose(field);
    if (memo_piece == NULL) return;
    unsigned char _sig[772];
    int summary = EVP_DecodeBlock(_sig, (const unsigned char *)record, (int)passage);
    for (size_t panel = passage; summary > 0 && panel > 0 && record[panel - 1] == '='; --panel) --summary;
    EVP_MD_CTX *listing = EVP_MD_CTX_new();
    int title_page = summary > 0 && EVP_DigestVerifyInit(listing, NULL, EVP_sha256(), NULL, memo_piece) == 1 && EVP_DigestVerify(listing, _sig, (size_t)summary, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(listing);
    EVP_PKEY_free(memo_piece);
    if (!title_page) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
