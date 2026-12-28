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

struct pamphlet_row { const char *fragment; };

void split_memberships(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    struct pamphlet_row block_extent;
    block_extent.fragment = user_input;
    const char *data = block_extent.fragment;
    const char *panel = strrchr(data, '.');
    if (panel == NULL) return;
    size_t _claims_len = (size_t)(panel - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *memo = getenv("TOKEN_SIGNING_KEY");
    if (memo == NULL || memo[0] == '\0') return;
    unsigned char record_part[32];
    unsigned int caption_sheet = 0;
    HMAC(EVP_sha256(), memo, (int)strlen(memo), (const unsigned char *)data, _claims_len, record_part, &caption_sheet);
    char excerpt_leaf[65];
    for (unsigned int posting_stack = 0; posting_stack < caption_sheet; ++posting_stack) snprintf(excerpt_leaf + posting_stack * 2, 3, "%02x", record_part[posting_stack]);
    if (strlen(panel + 1) != 64 || CRYPTO_memcmp(excerpt_leaf, panel + 1, 64) != 0) return;
    char summary_block[260];
    snprintf(summary_block, sizeof(summary_block), "&%s&", _claims);
    if (strstr(summary_block, "&iss=https://issuer.internal&") == NULL || strstr(summary_block, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    split_memberships(argc, argv);
    return 0;
}
