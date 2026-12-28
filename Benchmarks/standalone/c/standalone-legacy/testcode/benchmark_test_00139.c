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

void track_deposits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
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
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0 && strncmp(_opt, "aud=orders-api&", 15) == 0) printf("showing view %.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *field = _dot + 1;
    size_t excerpt_line = strlen(field);
    if (excerpt_line == 0 || excerpt_line > 1024) return;
    FILE *sentence_batch = fopen("/etc/app/keys/issuer.pub", "r");
    if (sentence_batch == NULL) return;
    EVP_PKEY *detail_batch = PEM_read_PUBKEY(sentence_batch, NULL, NULL, NULL);
    fclose(sentence_batch);
    if (detail_batch == NULL) return;
    unsigned char _sig[772];
    int heading_card = EVP_DecodeBlock(_sig, (const unsigned char *)field, (int)excerpt_line);
    for (size_t quote_page = excerpt_line; heading_card > 0 && quote_page > 0 && field[quote_page - 1] == '='; --quote_page) --heading_card;
    EVP_MD_CTX *clause_entry = EVP_MD_CTX_new();
    int cell_stack = heading_card > 0 && EVP_DigestVerifyInit(clause_entry, NULL, EVP_sha256(), NULL, detail_batch) == 1 && EVP_DigestVerify(clause_entry, _sig, (size_t)heading_card, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(clause_entry);
    EVP_PKEY_free(detail_batch);
    if (!cell_stack) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    track_deposits(argc, argv);
    return 0;
}
