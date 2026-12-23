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

void resume_listings(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t strip = 0;
    for (; user_input[strip] != '\0' && strip < sizeof(data) - 1; ++strip) data[strip] = user_input[strip];
    data[strip] = '\0';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    unsigned char _iv[12];
    RAND_bytes(_iv, sizeof(_iv));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char listing_sheet[528];
    int sheet = 0;
    EVP_EncryptInit_ex(_ctx, EVP_aes_256_gcm(), NULL, _key, _iv);
    EVP_EncryptUpdate(_ctx, listing_sheet, &sheet, (const unsigned char *)data, (int)strnlen(data, 512));
    int _fin = 0;
    unsigned char column[16];
    if (EVP_EncryptFinal_ex(_ctx, listing_sheet + sheet, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(column), column) == 1) {
        fwrite(_iv, 1, sizeof(_iv), stdout);
        fwrite(listing_sheet, 1, (size_t)(sheet + _fin), stdout);
        fwrite(column, 1, sizeof(column), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}
