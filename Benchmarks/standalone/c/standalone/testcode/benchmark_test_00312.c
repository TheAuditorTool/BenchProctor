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

void publish_locations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char piece[32], column_piece[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, piece, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, column_piece, NULL);
    unsigned char record[16 + 528 + 32];
    if (RAND_bytes(record, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int caption = 0, column = 0;
    int quote_sheet = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, piece, record) == 1 && EVP_EncryptUpdate(_ctx, record + 16, &caption, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, record + 16 + caption, &column) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!quote_sheet) return;
    size_t topic_batch = 16 + (size_t)(caption + column);
    HMAC(EVP_sha256(), column_piece, sizeof(column_piece), record, topic_batch, record + topic_batch, NULL);
    fwrite(record, 1, topic_batch + 32, stdout);
}

int main(int argc, char **argv)
{
    publish_locations(argc, argv);
    return 0;
}
