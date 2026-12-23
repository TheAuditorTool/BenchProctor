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

struct ledger_strip { const char *extent; };

void cancel_pledges(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    struct ledger_strip topic_group;
    topic_group.extent = user_input;
    const char *data = topic_group.extent;
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *passage[2] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int field = 0;
    for (int summary = 0; summary < 2; ++summary) {
        if (passage[summary] == NULL || passage[summary][0] == '\0') continue;
        unsigned char snapshot_batch[32];
        unsigned int record = 0;
        HMAC(EVP_sha256(), passage[summary], (int)strlen(passage[summary]), (const unsigned char *)data, _claims_len, snapshot_batch, &record);
        char panel[65];
        for (unsigned int listing = 0; listing < record; ++listing) snprintf(panel + listing * 2, 3, "%02x", snapshot_batch[listing]);
        if (strlen(_sig + 1) == 64 && CRYPTO_memcmp(panel, _sig + 1, 64) == 0) field = 1;
    }
    if (!field) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
