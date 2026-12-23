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

void show_ratings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL || strlen(_sig + 1) != 64) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *column[2] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int strip_leaf = 0;
    for (int quote = 0; quote < 2; ++quote) {
        if (column[quote] == NULL || column[quote][0] == '\0') continue;
        unsigned char note[32];
        unsigned int caption = 0;
        HMAC(EVP_sha256(), column[quote], (int)strlen(column[quote]), (const unsigned char *)data, _claims_len, note, &caption);
        char strip_sheet[65];
        for (unsigned int chunk = 0; chunk < caption; ++chunk) snprintf(strip_sheet + chunk * 2, 3, "%02x", note[chunk]);
        if (strlen(_sig + 1) == 64 && CRYPTO_memcmp(strip_sheet, _sig + 1, 64) == 0) strip_leaf = 1;
    }
    if (!strip_leaf) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
