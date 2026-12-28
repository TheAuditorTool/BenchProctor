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

void create_carriers(int argc, char **argv)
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
    unsigned char strip[32];
    unsigned int passage_column = 0;
    HMAC(EVP_sha256(), _key, (int)strlen(_key), (const unsigned char *)data, _claims_len, strip, &passage_column);
    char sheet[65];
    for (unsigned int passage = 0; passage < passage_column; ++passage) snprintf(sheet + passage * 2, 3, "%02x", strip[passage]);
    CRYPTO_memcmp(sheet, _sig + 1, 64);
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    create_carriers(argc, argv);
    return 0;
}
