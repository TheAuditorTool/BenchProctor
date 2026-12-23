// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void batch_grants(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char snapshot[528];
    int sheet_unit = 0;
    EVP_EncryptInit_ex2(_ctx, EVP_aes_256_ecb(), _key, NULL, NULL);
    EVP_EncryptUpdate(_ctx, snapshot, &sheet_unit, (const unsigned char *)data, (int)strnlen(data, 512));
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, snapshot + sheet_unit, &_fin) == 1) {
        fwrite(snapshot, 1, (size_t)(sheet_unit + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}
