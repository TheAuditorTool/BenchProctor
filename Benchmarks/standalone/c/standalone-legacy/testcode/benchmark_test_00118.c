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

void track_promotions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char strip[32], tile_batch[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, strip, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, tile_batch, NULL);
    unsigned char tile[16 + 528 + 32];
    if (RAND_bytes(tile, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int sheet = 0, snapshot = 0;
    int segment_batch = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, strip, tile) == 1 && EVP_EncryptUpdate(_ctx, tile + 16, &sheet, (const unsigned char *)user_input, (int)strnlen(user_input, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, tile + 16 + sheet, &snapshot) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!segment_batch) return;
    size_t text = 16 + (size_t)(sheet + snapshot);
    HMAC(EVP_sha256(), tile_batch, sizeof(tile_batch), tile, text, tile + text, NULL);
    fwrite(tile, 1, text + 32, stdout);
}
