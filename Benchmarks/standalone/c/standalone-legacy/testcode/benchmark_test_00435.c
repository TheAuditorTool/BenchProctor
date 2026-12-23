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

void review_branches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char strip[32], extent_record[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, strip, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, extent_record, NULL);
    unsigned char tile[16 + 528 + 32];
    if (RAND_bytes(tile, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int text = 0, snapshot = 0;
    int snapshot_unit = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, strip, tile) == 1 && EVP_EncryptUpdate(_ctx, tile + 16, &text, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, tile + 16 + text, &snapshot) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!snapshot_unit) return;
    size_t fragment = 16 + (size_t)(text + snapshot);
    HMAC(EVP_sha256(), extent_record, sizeof(extent_record), tile, fragment, tile + fragment, NULL);
    fwrite(tile, 1, fragment + 32, stdout);
}
