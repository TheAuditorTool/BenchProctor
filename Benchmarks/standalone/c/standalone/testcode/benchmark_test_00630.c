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

void settle_venues(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char sheet[32], excerpt_block[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, sheet, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, excerpt_block, NULL);
    unsigned char piece[16 + 528 + 32];
    if (RAND_bytes(piece, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int passage = 0, record = 0;
    int fragment_batch = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, sheet, piece) == 1 && EVP_EncryptUpdate(_ctx, piece + 16, &passage, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, piece + 16 + passage, &record) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!fragment_batch) return;
    size_t title = 16 + (size_t)(passage + record);
    HMAC(EVP_sha256(), excerpt_block, sizeof(excerpt_block), piece, title, piece + title, NULL);
    fwrite(piece, 1, title + 32, stdout);
}

int main(int argc, char **argv)
{
    settle_venues(argc, argv);
    return 0;
}
