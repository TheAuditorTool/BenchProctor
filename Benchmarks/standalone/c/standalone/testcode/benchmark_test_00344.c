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

static const char *derive_lot(const char *panel) { while (*panel == ' ') panel++; return panel; }

void resume_transfers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    const char *data = derive_lot(user_input);
    const char *strip_batch = strrchr(data, '.');
    if (strip_batch == NULL || strlen(strip_batch + 1) != 64) return;
    size_t _claims_len = (size_t)(strip_batch - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *row = getenv("TOKEN_SIGNING_KEY");
    if (row == NULL || row[0] == '\0') return;
    unsigned char quote[32];
    unsigned int phrase_entry = 0;
    HMAC(EVP_sha256(), row, (int)strlen(row), (const unsigned char *)data, _claims_len, quote, &phrase_entry);
    char listing_entry[65];
    for (unsigned int tile_column = 0; tile_column < phrase_entry; ++tile_column) snprintf(listing_entry + tile_column * 2, 3, "%02x", quote[tile_column]);
    if (CRYPTO_memcmp(listing_entry, strip_batch + 1, 64) != 0) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    resume_transfers(argc, argv);
    return 0;
}
