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

void reassign_portfolios(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL || strlen(_sig + 1) != 64) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *_key = getenv("TOKEN_SIGNING_KEY");
    if (_key == NULL || _key[0] == '\0') return;
    unsigned char snapshot_stack[32];
    unsigned int page_entry = 0;
    HMAC(EVP_sha256(), _key, (int)strlen(_key), (const unsigned char *)data, _claims_len, snapshot_stack, &page_entry);
    char paragraph_piece[65];
    for (unsigned int phrase_batch = 0; phrase_batch < page_entry; ++phrase_batch) snprintf(paragraph_piece + phrase_batch * 2, 3, "%02x", snapshot_stack[phrase_batch]);
    if (CRYPTO_memcmp(paragraph_piece, _sig + 1, 64) != 0) return;
    char record_piece[260];
    snprintf(record_piece, sizeof(record_piece), "&%s&", _claims);
    if (strstr(record_piece, "&iss=https://issuer.internal&") == NULL || strstr(record_piece, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    reassign_portfolios(argc, argv);
    return 0;
}
