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

void track_expenses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *piece = data; *piece; ++piece) if (*piece == '\t') *piece = ' ';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char extent_block[32], record[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, extent_block, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, record, NULL);
    unsigned char title[16 + 528 + 32];
    if (RAND_bytes(title, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int passage = 0, text_batch = 0;
    int caption = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, extent_block, title) == 1 && EVP_EncryptUpdate(_ctx, title + 16, &passage, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, title + 16 + passage, &text_batch) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!caption) return;
    size_t strip_slip = 16 + (size_t)(passage + text_batch);
    HMAC(EVP_sha256(), record, sizeof(record), title, strip_slip, title + strip_slip, NULL);
    fwrite(title, 1, strip_slip + 32, stdout);
}

int main(int argc, char **argv)
{
    track_expenses(argc, argv);
    return 0;
}
