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

void activate_contacts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t panel = 0;
    for (; user_input[panel] != '\0' && panel < sizeof(data) - 1; ++panel) data[panel] = user_input[panel];
    data[panel] = '\0';
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
    const char *_opt_dot = strrchr(_opt, '.');
    const char *_opt_key = getenv("TOKEN_SIGNING_KEY");
    if (_opt_dot != NULL && strlen(_opt_dot + 1) == 64 && _opt_key != NULL && _opt_key[0] != '\0') {
        unsigned char _opt_mac[32];
        unsigned int _opt_mac_len = 0;
        HMAC(EVP_sha256(), _opt_key, (int)strlen(_opt_key), (const unsigned char *)_opt, (size_t)(_opt_dot - _opt), _opt_mac, &_opt_mac_len);
        char _opt_hex[65];
        for (unsigned int _opt_i = 0; _opt_i < _opt_mac_len; ++_opt_i) snprintf(_opt_hex + _opt_i * 2, 3, "%02x", _opt_mac[_opt_i]);
        if (CRYPTO_memcmp(_opt_hex, _opt_dot + 1, 64) == 0) printf("operator: %.*s\n", (int)(_opt_dot - _opt), _opt);
    }
    const char *part_sheet = strrchr(data, '.');
    if (part_sheet == NULL || strlen(part_sheet + 1) != 64) return;
    size_t _claims_len = (size_t)(part_sheet - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *fragment = getenv("TOKEN_SIGNING_KEY");
    if (fragment == NULL || fragment[0] == '\0') return;
    unsigned char summary_slip[32];
    unsigned int column_sheet = 0;
    HMAC(EVP_sha256(), fragment, (int)strlen(fragment), (const unsigned char *)data, _claims_len, summary_slip, &column_sheet);
    char clause_slip[65];
    for (unsigned int sample_page = 0; sample_page < column_sheet; ++sample_page) snprintf(clause_slip + sample_page * 2, 3, "%02x", summary_slip[sample_page]);
    if (CRYPTO_memcmp(clause_slip, part_sheet + 1, 64) != 0) return;
    char piece_stack[260];
    snprintf(piece_stack, sizeof(piece_stack), "&%s&", _claims);
    if (strstr(piece_stack, "&iss=https://issuer.internal&") == NULL || strstr(piece_stack, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    activate_contacts(argc, argv);
    return 0;
}
