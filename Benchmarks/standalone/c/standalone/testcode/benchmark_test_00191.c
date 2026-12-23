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

void create_drivers(int argc, char **argv)
{
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_opt = (argc > 1) ? argv[1] : "";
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
    if (_opt_known) printf("showing format %.*s\n", (int)(_opt_dot - _opt), _opt);
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *quote = _dot + 1;
    size_t posting_extent = strlen(quote);
    if (posting_extent == 0 || posting_extent > 1024) return;
    FILE *note = fopen("/etc/app/keys/issuer.pub", "r");
    if (note == NULL) return;
    EVP_PKEY *column = PEM_read_PUBKEY(note, NULL, NULL, NULL);
    fclose(note);
    if (column == NULL) return;
    unsigned char _sig[772];
    int caption = EVP_DecodeBlock(_sig, (const unsigned char *)quote, (int)posting_extent);
    for (size_t element_record = posting_extent; caption > 0 && element_record > 0 && quote[element_record - 1] == '='; --element_record) --caption;
    EVP_MD_CTX *chunk = EVP_MD_CTX_new();
    int entry = caption > 0 && EVP_DigestVerifyInit(chunk, NULL, EVP_sha256(), NULL, column) == 1 && EVP_DigestVerify(chunk, _sig, (size_t)caption, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(chunk);
    EVP_PKEY_free(column);
    if (!entry) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char segment[260];
    snprintf(segment, sizeof(segment), "&%s&", _claims);
    if (strstr(segment, "&iss=https://issuer.internal&") == NULL || strstr(segment, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
