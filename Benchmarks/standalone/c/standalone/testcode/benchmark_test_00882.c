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

void create_dispatches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0 && strncmp(_opt, "aud=orders-api&", 15) == 0) printf("client=%.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *_dot = strchr(user_input, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - user_input);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *entry = _dot + 1;
    size_t card_unit = strlen(entry);
    if (card_unit == 0 || card_unit > 1024) return;
    FILE *caption = fopen("/etc/app/keys/issuer.pub", "r");
    if (caption == NULL) return;
    EVP_PKEY *note = PEM_read_PUBKEY(caption, NULL, NULL, NULL);
    fclose(caption);
    if (note == NULL) return;
    unsigned char _sig[772];
    int quote = EVP_DecodeBlock(_sig, (const unsigned char *)entry, (int)card_unit);
    for (size_t piece_stack = card_unit; quote > 0 && piece_stack > 0 && entry[piece_stack - 1] == '='; --piece_stack) --quote;
    EVP_MD_CTX *chunk = EVP_MD_CTX_new();
    int segment = quote > 0 && EVP_DigestVerifyInit(chunk, NULL, EVP_sha256(), NULL, note) == 1 && EVP_DigestVerify(chunk, _sig, (size_t)quote, (const unsigned char *)user_input, _payload_len) == 1;
    EVP_MD_CTX_free(chunk);
    EVP_PKEY_free(note);
    if (!segment) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)user_input, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
