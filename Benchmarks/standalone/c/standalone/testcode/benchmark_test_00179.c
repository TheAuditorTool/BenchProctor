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

void hold_fulfillments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *_opt = getenv("CONTENT_TYPE");
    if (_opt == NULL) _opt = "";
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
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    const char *panel = strrchr(user_input, '.');
    if (panel == NULL) return;
    size_t _claims_len = (size_t)(panel - user_input);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, user_input);
    const char *slot_leaf = getenv("TOKEN_SIGNING_KEY");
    if (slot_leaf == NULL || slot_leaf[0] == '\0') return;
    unsigned char clause_stack[32];
    unsigned int quote_block = 0;
    HMAC(EVP_sha256(), slot_leaf, (int)strlen(slot_leaf), (const unsigned char *)user_input, _claims_len, clause_stack, &quote_block);
    char item_panel[65];
    for (unsigned int entry_card = 0; entry_card < quote_block; ++entry_card) snprintf(item_panel + entry_card * 2, 3, "%02x", clause_stack[entry_card]);
    if (strlen(panel + 1) != 64 || CRYPTO_memcmp(item_panel, panel + 1, 64) != 0) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    hold_fulfillments(argc, argv);
    return 0;
}
