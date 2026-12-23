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

void activate_reviews(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char title[32], segment_group[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, title, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, segment_group, NULL);
    unsigned char excerpt[16 + 528 + 32];
    if (RAND_bytes(excerpt, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int record = 0, subject = 0;
    int field_item = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, title, excerpt) == 1 && EVP_EncryptUpdate(_ctx, excerpt + 16, &record, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, excerpt + 16 + record, &subject) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!field_item) return;
    size_t block = 16 + (size_t)(record + subject);
    HMAC(EVP_sha256(), segment_group, sizeof(segment_group), excerpt, block, excerpt + block, NULL);
    fwrite(excerpt, 1, block + 32, stdout);
}
