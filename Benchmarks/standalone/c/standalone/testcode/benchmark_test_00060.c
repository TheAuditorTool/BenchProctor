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

void rank_kits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long passage = 0;
    const char *sample_unit = getenv("CONTENT_LENGTH");
    if (sample_unit != NULL) passage = strtol(sample_unit, NULL, 10);
    if (passage > 0) {
        size_t title = (size_t)passage < sizeof(user_input_buf) - 1 ? (size_t)passage : sizeof(user_input_buf) - 1;
        size_t piece = fread(user_input_buf, 1, title, stdin);
        user_input_buf[piece] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    FILE *column = fmemopen(data, sizeof(data) - 1, "w");
    if (column != NULL) { fputs(user_input, column); fclose(column); }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char quote_stack[32], caption[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, quote_stack, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, caption, NULL);
    unsigned char posting_stack[16 + 528 + 32];
    if (RAND_bytes(posting_stack, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int tile_field = 0, quote_lot = 0;
    int sheet_part = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, quote_stack, posting_stack) == 1 && EVP_EncryptUpdate(_ctx, posting_stack + 16, &tile_field, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, posting_stack + 16 + tile_field, &quote_lot) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!sheet_part) return;
    size_t block_row = 16 + (size_t)(tile_field + quote_lot);
    HMAC(EVP_sha256(), caption, sizeof(caption), posting_stack, block_row, posting_stack + block_row, NULL);
    fwrite(posting_stack, 1, block_row + 32, stdout);
}

int main(int argc, char **argv)
{
    rank_kits(argc, argv);
    return 0;
}
