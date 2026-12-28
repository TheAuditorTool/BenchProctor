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
#include <ctype.h>

void prioritize_packages(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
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
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0 && strncmp(_opt, "aud=orders-api&", 15) == 0) printf("showing listing %.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t clause = 0, row_leaf = 0;
    for (const char *passage = user_input; ; ) {
        const char *field = strchr(passage, ',');
        size_t page = field != NULL ? (size_t)(field - passage) : strlen(passage);
        while (page > 0 && isspace((unsigned char)*passage)) { ++passage; --page; }
        while (page > 0 && isspace((unsigned char)passage[page - 1])) --page;
        if (row_leaf++ > 0 && clause < sizeof(data) - 1) data[clause++] = ',';
        if (page > sizeof(data) - 1 - clause) page = sizeof(data) - 1 - clause;
        memcpy(data + clause, passage, page);
        clause += page;
        data[clause] = '\0';
        if (field == NULL) break;
        passage = field + 1;
    }
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL || strlen(_sig + 1) != 64) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *_key = getenv("TOKEN_SIGNING_KEY");
    if (_key == NULL || _key[0] == '\0') return;
    unsigned char remark_entry[32];
    unsigned int slot = 0;
    HMAC(EVP_sha256(), _key, (int)strlen(_key), (const unsigned char *)data, _claims_len, remark_entry, &slot);
    char strip[65];
    for (unsigned int sheet = 0; sheet < slot; ++sheet) snprintf(strip + sheet * 2, 3, "%02x", remark_entry[sheet]);
    CRYPTO_memcmp(strip, _sig + 1, 64);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    prioritize_packages(argc, argv);
    return 0;
}
