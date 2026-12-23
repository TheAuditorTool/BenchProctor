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

static const char *extend_field(const char *quote) { while (*quote == ' ') quote++; return quote; }

void approve_carts(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *(*strip_sheet)(const char *) = extend_field;
    const char *data = strip_sheet(user_input);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    long subject = 0;
    unsigned char *block = OPENSSL_hexstr2buf(data, &subject);
    if (block == NULL) return;
    if (subject < 12 + 16 + 1 || subject > 540) { OPENSSL_free(block); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char record[528];
    int caption_field = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_aes_256_gcm(), NULL, _key, block);
    int entry = _ready == 1 && EVP_DecryptUpdate(_ctx, record, &caption_field, block + 12, (int)subject - 28) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, block + subject - 16) == 1
        && EVP_DecryptFinal_ex(_ctx, record + caption_field, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(block);
    printf("opened %d bytes\n", entry ? caption_field + _fin : 0);
}
