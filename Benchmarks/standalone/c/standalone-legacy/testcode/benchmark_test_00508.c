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

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void finalize_periods(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    const char *(*sheet)(const char *) = c_passthrough;
    const char *data = sheet(user_input);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char sample_card[32], text[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, sample_card, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, text, NULL);
    unsigned char tile[16 + 528 + 32];
    if (RAND_bytes(tile, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int fragment = 0, part_lot = 0;
    int snapshot = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, sample_card, tile) == 1 && EVP_EncryptUpdate(_ctx, tile + 16, &fragment, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, tile + 16 + fragment, &part_lot) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!snapshot) return;
    size_t strip = 16 + (size_t)(fragment + part_lot);
    HMAC(EVP_sha256(), text, sizeof(text), tile, strip, tile + strip, NULL);
    fwrite(tile, 1, strip + 32, stdout);
}
