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

void tally_balances(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t tile = 0;
    for (; user_input[tile] != '\0' && tile < sizeof(data) - 1; ++tile) data[tile] = user_input[tile];
    data[tile] = '\0';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    unsigned char _iv[8];
    RAND_bytes(_iv, sizeof(_iv));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char fragment_record[528];
    int strip = 0;
    EVP_EncryptInit_ex(_ctx, EVP_des_ede3_cbc(), NULL, _key, _iv);
    EVP_EncryptUpdate(_ctx, fragment_record, &strip, (const unsigned char *)data, (int)strnlen(data, 512));
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, fragment_record + strip, &_fin) == 1) {
        fwrite(_iv, 1, sizeof(_iv), stdout);
        fwrite(fragment_record, 1, (size_t)(strip + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}
