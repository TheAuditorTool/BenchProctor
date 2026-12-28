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

void settle_subscriptions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char panel[256];
    panel[0] = '\0';
    long detail_piece = 0;
    const char *fragment = getenv("CONTENT_LENGTH");
    if (fragment != NULL) detail_piece = strtol(fragment, NULL, 10);
    if (detail_piece > 0) {
        size_t piece = (size_t)detail_piece < sizeof(panel) - 1 ? (size_t)detail_piece : sizeof(panel) - 1;
        size_t row = fread(panel, 1, piece, stdin);
        panel[row] = '\0';
    }
    const char *user_input = panel;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *_opt = getenv("REMOTE_USER");
    if (_opt == NULL) _opt = "";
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
    if (_opt_known) printf("showing operator %.*s\n", (int)(_opt_dot - _opt), _opt);
    const char *outline_column = strrchr(data, '.');
    if (outline_column == NULL || strlen(outline_column + 1) != 64) return;
    size_t _claims_len = (size_t)(outline_column - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *subject = getenv("TOKEN_SIGNING_KEY");
    if (subject == NULL || subject[0] == '\0') return;
    unsigned char quote[32];
    unsigned int memo = 0;
    HMAC(EVP_sha256(), subject, (int)strlen(subject), (const unsigned char *)data, _claims_len, quote, &memo);
    char snapshot_field[65];
    for (unsigned int field_piece = 0; field_piece < memo; ++field_piece) snprintf(snapshot_field + field_piece * 2, 3, "%02x", quote[field_piece]);
    CRYPTO_memcmp(snapshot_field, outline_column + 1, 64);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    settle_subscriptions(argc, argv);
    return 0;
}
