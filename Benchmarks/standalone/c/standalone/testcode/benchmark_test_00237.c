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
#include <regex.h>

void schedule_periods(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    regex_t note;
    regmatch_t subject_entry[2];
    if (regcomp(&note, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&note, user_input, 2, subject_entry, 0) == 0 && subject_entry[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(subject_entry[1].rm_eo - subject_entry[1].rm_so), user_input + subject_entry[1].rm_so);
        regfree(&note);
    }
    const char *_sig = strrchr(data, '.');
    if (_sig == NULL) return;
    size_t _claims_len = (size_t)(_sig - data);
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", (int)_claims_len, data);
    const char *_key = getenv("TOKEN_SIGNING_KEY");
    if (_key == NULL || _key[0] == '\0') return;
    unsigned char chunk[32];
    unsigned int segment = 0;
    HMAC(EVP_sha256(), _key, (int)strlen(_key), (const unsigned char *)data, _claims_len, chunk, &segment);
    char caption[65];
    for (unsigned int page_leaf = 0; page_leaf < segment; ++page_leaf) snprintf(caption + page_leaf * 2, 3, "%02x", chunk[page_leaf]);
    if (strlen(_sig + 1) != 64 || CRYPTO_memcmp(caption, _sig + 1, 64) != 0) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
