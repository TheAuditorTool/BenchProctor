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

void restore_registrations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t row = 0;
    for (; user_input[row] != '\0' && row < sizeof(data) - 1; ++row) data[row] = user_input[row];
    data[row] = '\0';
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
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0) printf("view=%.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *sample_part = strrchr(data, '.');
    if (sample_part == NULL) return;
    size_t _claims_len = (size_t)(sample_part - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *memo = getenv("TOKEN_SIGNING_KEY");
    if (memo == NULL || memo[0] == '\0') return;
    unsigned char quote[32];
    unsigned int piece = 0;
    HMAC(EVP_sha256(), memo, (int)strlen(memo), (const unsigned char *)data, _claims_len, quote, &piece);
    char remark_stack[65];
    for (unsigned int outline_piece = 0; outline_piece < piece; ++outline_piece) snprintf(remark_stack + outline_piece * 2, 3, "%02x", quote[outline_piece]);
    if (strlen(sample_part + 1) != 64 || CRYPTO_memcmp(remark_stack, sample_part + 1, 64) != 0) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    restore_registrations(argc, argv);
    return 0;
}
