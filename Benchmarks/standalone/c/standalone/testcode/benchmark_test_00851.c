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

void finalize_guests(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long chunk = 0;
    const char *excerpt_batch = getenv("CONTENT_LENGTH");
    if (excerpt_batch != NULL) chunk = strtol(excerpt_batch, NULL, 10);
    if (chunk > 0) {
        size_t quote = (size_t)chunk < sizeof(user_input_buf) - 1 ? (size_t)chunk : sizeof(user_input_buf) - 1;
        size_t segment = fread(user_input_buf, 1, quote, stdin);
        user_input_buf[segment] = '\0';
    }
    const char *user_input = user_input_buf;
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *_key = getenv("TOKEN_SIGNING_KEY");
    if (_key == NULL || _key[0] == '\0') return;
    unsigned char note[32];
    unsigned int outline_batch = 0;
    HMAC(EVP_sha256(), _key, (int)strlen(_key), (const unsigned char *)data, _claims_len, note, &outline_batch);
    char column[65];
    for (unsigned int caption = 0; caption < outline_batch; ++caption) snprintf(column + caption * 2, 3, "%02x", note[caption]);
    if (strlen(_sig + 1) != 64 || CRYPTO_memcmp(column, _sig + 1, 64) != 0) return;
    char entry[260];
    snprintf(entry, sizeof(entry), "&%s&", _claims);
    if (strstr(entry, "&iss=https://issuer.internal&") == NULL || strstr(entry, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
