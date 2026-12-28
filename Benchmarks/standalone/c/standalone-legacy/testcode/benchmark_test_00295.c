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

void split_enrollments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    const char *_sig = strrchr(user_input, '.');
    if (_sig == NULL) return;
    size_t _claims_len = (size_t)(_sig - user_input);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, user_input);
    const char *_key = getenv("TOKEN_SIGNING_KEY");
    if (_key == NULL || _key[0] == '\0') return;
    unsigned char page[32];
    unsigned int cell_page = 0;
    HMAC(EVP_sha256(), _key, (int)strlen(_key), (const unsigned char *)user_input, _claims_len, page, &cell_page);
    char panel_sheet[65];
    for (unsigned int summary_record = 0; summary_record < cell_page; ++summary_record) snprintf(panel_sheet + summary_record * 2, 3, "%02x", page[summary_record]);
    if (strlen(_sig + 1) != 64 || CRYPTO_memcmp(panel_sheet, _sig + 1, 64) != 0) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}

int main(int argc, char **argv)
{
    split_enrollments(argc, argv);
    return 0;
}
