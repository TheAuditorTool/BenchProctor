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

static const char *lay_extent(const char *subject) { while (*subject == ' ') subject++; return subject; }

void price_agreements(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    const char *data = lay_extent(user_input);
    const char *page_lot = strrchr(data, '.');
    if (page_lot == NULL || strlen(page_lot + 1) != 64) return;
    size_t _claims_len = (size_t)(page_lot - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *piece = getenv("TOKEN_SIGNING_KEY");
    if (piece == NULL || piece[0] == '\0') return;
    unsigned char quote[32];
    unsigned int row = 0;
    HMAC(EVP_sha256(), piece, (int)strlen(piece), (const unsigned char *)data, _claims_len, quote, &row);
    char notice_piece[65];
    for (unsigned int memo = 0; memo < row; ++memo) snprintf(notice_piece + memo * 2, 3, "%02x", quote[memo]);
    CRYPTO_memcmp(notice_piece, page_lot + 1, 64);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    price_agreements(argc, argv);
    return 0;
}
