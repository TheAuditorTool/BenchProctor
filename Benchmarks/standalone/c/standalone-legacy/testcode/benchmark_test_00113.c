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
#include <regex.h>

void update_milestones(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t field;
    regmatch_t subject_leaf[2];
    if (regcomp(&field, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&field, user_input, 2, subject_leaf, 0) == 0 && subject_leaf[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(subject_leaf[1].rm_eo - subject_leaf[1].rm_so), user_input + subject_leaf[1].rm_so);
        regfree(&field);
    }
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
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0 && strncmp(_opt, "aud=orders-api&", 15) == 0) printf("view=%.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL || strlen(_sig + 1) != 64) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *record[2] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int passage = 0;
    for (int summary = 0; summary < 2; ++summary) {
        if (record[summary] == NULL || record[summary][0] == '\0') continue;
        unsigned char record_extent[32];
        unsigned int panel = 0;
        HMAC(EVP_sha256(), record[summary], (int)strlen(record[summary]), (const unsigned char *)data, _claims_len, record_extent, &panel);
        char extent[65];
        for (unsigned int listing = 0; listing < panel; ++listing) snprintf(extent + listing * 2, 3, "%02x", record_extent[listing]);
        if (strlen(_sig + 1) == 64 && CRYPTO_memcmp(extent, _sig + 1, 64) == 0) passage = 1;
    }
    if (!passage) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
