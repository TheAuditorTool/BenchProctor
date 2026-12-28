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

void price_forecasts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *strip = fmemopen(data, sizeof(data) - 1, "w");
    if (strip != NULL) { fputs(user_input, strip); fclose(strip); }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char heading_row[32], draft[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, heading_row, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, draft, NULL);
    unsigned char block[16 + 528 + 32];
    if (RAND_bytes(block, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int excerpt = 0, chunk_item = 0;
    int row_piece = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, heading_row, block) == 1 && EVP_EncryptUpdate(_ctx, block + 16, &excerpt, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, block + 16 + excerpt, &chunk_item) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!row_piece) return;
    size_t piece_part = 16 + (size_t)(excerpt + chunk_item);
    HMAC(EVP_sha256(), draft, sizeof(draft), block, piece_part, block + piece_part, NULL);
    fwrite(block, 1, piece_part + 32, stdout);
}

int main(int argc, char **argv)
{
    price_forecasts(argc, argv);
    return 0;
}
