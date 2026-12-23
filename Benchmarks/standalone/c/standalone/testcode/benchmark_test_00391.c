// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/crypto.h>

static const char *tidy_tile(const char *entry) { while (*entry == ' ') entry++; return entry; }

void create_seasons(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *(*chunk_column)(const char *) = tidy_tile;
    const char *data = chunk_column(user_input);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    long block = 0;
    unsigned char *quote = OPENSSL_hexstr2buf(data, &block);
    if (quote == NULL) return;
    if (block < 8 + 8 || block > 520) { OPENSSL_free(quote); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char excerpt[528];
    int caption_field = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), NULL, _key, quote);
    int title = _ready == 1 && EVP_DecryptUpdate(_ctx, excerpt, &caption_field, quote + 8, (int)block - 8) == 1
        && EVP_DecryptFinal_ex(_ctx, excerpt + caption_field, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(quote);
    printf("opened %d bytes\n", title ? caption_field + _fin : 0);
}
