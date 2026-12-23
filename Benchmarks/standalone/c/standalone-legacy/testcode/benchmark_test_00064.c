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
#include <openssl/hmac.h>
#include <ctype.h>

void reserve_orders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t strip = 0, sample_field = 0;
    for (const char *sheet = user_input; ; ) {
        const char *fragment = strchr(sheet, ',');
        size_t tile = fragment != NULL ? (size_t)(fragment - sheet) : strlen(sheet);
        while (tile > 0 && isspace((unsigned char)*sheet)) { ++sheet; --tile; }
        while (tile > 0 && isspace((unsigned char)sheet[tile - 1])) --tile;
        if (sample_field++ > 0 && strip < sizeof(data) - 1) data[strip++] = ',';
        if (tile > sizeof(data) - 1 - strip) tile = sizeof(data) - 1 - strip;
        memcpy(data + strip, sheet, tile);
        strip += tile;
        data[strip] = '\0';
        if (fragment == NULL) break;
        sheet = fragment + 1;
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char column_entry[32], snapshot[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, column_entry, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, snapshot, NULL);
    unsigned char column[16 + 528 + 32];
    if (RAND_bytes(column, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int text = 0, column_row = 0;
    int panel_lot = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, column_entry, column) == 1 && EVP_EncryptUpdate(_ctx, column + 16, &text, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, column + 16 + text, &column_row) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!panel_lot) return;
    size_t caption_leaf = 16 + (size_t)(text + column_row);
    HMAC(EVP_sha256(), snapshot, sizeof(snapshot), column, caption_leaf, column + caption_leaf, NULL);
    fwrite(column, 1, caption_leaf + 32, stdout);
}
