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

void restore_shifts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *row = strrchr(data, '.');
    if (row == NULL) return;
    size_t _claims_len = (size_t)(row - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *heading_page[2] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int subject = 0;
    for (int outline_lot = 0; outline_lot < 2; ++outline_lot) {
        if (heading_page[outline_lot] == NULL || heading_page[outline_lot][0] == '\0') continue;
        unsigned char heading_leaf[32];
        unsigned int entry_strip = 0;
        HMAC(EVP_sha256(), heading_page[outline_lot], (int)strlen(heading_page[outline_lot]), (const unsigned char *)data, _claims_len, heading_leaf, &entry_strip);
        char item_batch[65];
        for (unsigned int subject_extent = 0; subject_extent < entry_strip; ++subject_extent) snprintf(item_batch + subject_extent * 2, 3, "%02x", heading_leaf[subject_extent]);
        if (strlen(row + 1) == 64 && CRYPTO_memcmp(item_batch, row + 1, 64) == 0) subject = 1;
    }
    if (!subject) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    restore_shifts(argc, argv);
    return 0;
}
