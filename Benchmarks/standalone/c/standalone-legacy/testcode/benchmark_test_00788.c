// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/hmac.h>
#include <openssl/evp.h>
#include <openssl/crypto.h>

void tally_jobs(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t field = strlen(data);
    while (field > 0 && (data[field - 1] == ' ' || data[field - 1] == '\t')) data[--field] = '\0';
    const char *_opt = getenv("QUERY_STRING");
    if (_opt == NULL) _opt = "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0 && strncmp(_opt, "aud=orders-api&", 15) == 0) printf("listing=%.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *sentence_stack[2] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int strip = 0;
    for (int clause = 0; clause < 2; ++clause) {
        if (sentence_stack[clause] == NULL || sentence_stack[clause][0] == '\0') continue;
        unsigned char row_sheet[32];
        unsigned int piece_sheet = 0;
        HMAC(EVP_sha256(), sentence_stack[clause], (int)strlen(sentence_stack[clause]), (const unsigned char *)data, _claims_len, row_sheet, &piece_sheet);
        char excerpt_entry[65];
        for (unsigned int fragment_card = 0; fragment_card < piece_sheet; ++fragment_card) snprintf(excerpt_entry + fragment_card * 2, 3, "%02x", row_sheet[fragment_card]);
        if (strlen(_sig + 1) == 64 && CRYPTO_memcmp(excerpt_entry, _sig + 1, 64) == 0) strip = 1;
    }
    if (!strip) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    tally_jobs(argc, argv);
    return 0;
}
