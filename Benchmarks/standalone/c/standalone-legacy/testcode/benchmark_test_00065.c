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

void confirm_teams(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *_key = getenv("TOKEN_SIGNING_KEY");
    if (_key == NULL || _key[0] == '\0') return;
    unsigned char field[32];
    unsigned int paragraph_item = 0;
    HMAC(EVP_sha256(), _key, (int)strlen(_key), (const unsigned char *)data, _claims_len, field, &paragraph_item);
    char listing[65];
    for (unsigned int extent = 0; extent < paragraph_item; ++extent) snprintf(listing + extent * 2, 3, "%02x", field[extent]);
    if (strlen(_sig + 1) != 64 || CRYPTO_memcmp(listing, _sig + 1, 64) != 0) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
