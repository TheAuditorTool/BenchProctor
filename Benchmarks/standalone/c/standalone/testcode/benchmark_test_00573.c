// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <ctype.h>

void pause_drivers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t entry = 0, chunk_lot = 0;
    for (const char *title = user_input; ; ) {
        const char *quote = strchr(title, ',');
        size_t block = quote != NULL ? (size_t)(quote - title) : strlen(title);
        while (block > 0 && isspace((unsigned char)*title)) { ++title; --block; }
        while (block > 0 && isspace((unsigned char)title[block - 1])) --block;
        if (chunk_lot++ > 0 && entry < sizeof(data) - 1) data[entry++] = ',';
        if (block > sizeof(data) - 1 - entry) block = sizeof(data) - 1 - entry;
        memcpy(data + entry, title, block);
        entry += block;
        data[entry] = '\0';
        if (quote == NULL) break;
        title = quote + 1;
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_EncryptInit_ex2(_ctx, EVP_aes_256_ecb(), _key, NULL, NULL);
    EVP_EncryptUpdate(_ctx, _ct, &_ctl, (const unsigned char *)data, (int)strnlen(data, 512));
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1) {
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}
