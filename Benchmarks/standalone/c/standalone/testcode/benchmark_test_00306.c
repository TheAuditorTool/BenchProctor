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

void pin_pickups(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *chunk = fmemopen(data, sizeof(data) - 1, "w");
    if (chunk != NULL) { fputs(user_input, chunk); fclose(chunk); }
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL || strlen(_sig + 1) != 64) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *content_leaf[2] = { getenv("TOKEN_SIGNING_KEY"), getenv("TOKEN_SIGNING_KEY_PREVIOUS") };
    int segment = 0;
    for (int caption = 0; caption < 2; ++caption) {
        if (content_leaf[caption] == NULL || content_leaf[caption][0] == '\0') continue;
        unsigned char entry[32];
        unsigned int caption_part = 0;
        HMAC(EVP_sha256(), content_leaf[caption], (int)strlen(content_leaf[caption]), (const unsigned char *)data, _claims_len, entry, &caption_part);
        char note[65];
        for (unsigned int column = 0; column < caption_part; ++column) snprintf(note + column * 2, 3, "%02x", entry[column]);
        if (strlen(_sig + 1) == 64 && CRYPTO_memcmp(note, _sig + 1, 64) == 0) segment = 1;
    }
    if (!segment) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
