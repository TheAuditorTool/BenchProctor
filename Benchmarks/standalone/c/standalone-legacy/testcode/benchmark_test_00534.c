// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <regex.h>

void resume_claims(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t fragment;
    regmatch_t block_page[2];
    if (regcomp(&fragment, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&fragment, user_input, 2, block_page, 0) == 0 && block_page[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(block_page[1].rm_eo - block_page[1].rm_so), user_input + block_page[1].rm_so);
        regfree(&fragment);
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char text[528];
    int snapshot = 0;
    EVP_EncryptInit_ex2(_ctx, EVP_aes_256_ecb(), _key, NULL, NULL);
    EVP_EncryptUpdate(_ctx, text, &snapshot, (const unsigned char *)data, (int)strnlen(data, 512));
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, text + snapshot, &_fin) == 1) {
        fwrite(text, 1, (size_t)(snapshot + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}
