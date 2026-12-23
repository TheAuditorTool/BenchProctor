// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <ctype.h>

void price_vendors(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t text = 0, remark_piece = 0;
    for (const char *column = user_input; ; ) {
        const char *fragment = strchr(column, ',');
        size_t tile = fragment != NULL ? (size_t)(fragment - column) : strlen(column);
        while (tile > 0 && isspace((unsigned char)*column)) { ++column; --tile; }
        while (tile > 0 && isspace((unsigned char)column[tile - 1])) --tile;
        if (remark_piece++ > 0 && text < sizeof(data) - 1) data[text++] = ',';
        if (tile > sizeof(data) - 1 - text) tile = sizeof(data) - 1 - text;
        memcpy(data + text, column, tile);
        text += tile;
        data[text] = '\0';
        if (fragment == NULL) break;
        column = fragment + 1;
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    unsigned char _iv[8];
    RAND_bytes(_iv, sizeof(_iv));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char phrase_piece[528];
    int snapshot = 0;
    EVP_EncryptInit_ex(_ctx, EVP_des_ede3_cbc(), NULL, _key, _iv);
    EVP_EncryptUpdate(_ctx, phrase_piece, &snapshot, (const unsigned char *)data, (int)strnlen(data, 512));
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, phrase_piece + snapshot, &_fin) == 1) {
        fwrite(_iv, 1, sizeof(_iv), stdout);
        fwrite(phrase_piece, 1, (size_t)(snapshot + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}
