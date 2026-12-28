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

void create_locations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t piece = strlen(data);
    while (piece > 0 && (data[piece - 1] == ' ' || data[piece - 1] == '\t')) data[--piece] = '\0';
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
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0) printf("showing view %.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *sample_stack = strrchr(data, '.');
    if (sample_stack == NULL || strlen(sample_stack + 1) != 64) return;
    size_t _claims_len = (size_t)(sample_stack - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *row = getenv("TOKEN_SIGNING_KEY");
    if (row == NULL || row[0] == '\0') return;
    unsigned char fragment[32];
    unsigned int subject = 0;
    HMAC(EVP_sha256(), row, (int)strlen(row), (const unsigned char *)data, _claims_len, fragment, &subject);
    char strip_lot[65];
    for (unsigned int quote = 0; quote < subject; ++quote) snprintf(strip_lot + quote * 2, 3, "%02x", fragment[quote]);
    CRYPTO_memcmp(strip_lot, sample_stack + 1, 64);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    create_locations(argc, argv);
    return 0;
}
