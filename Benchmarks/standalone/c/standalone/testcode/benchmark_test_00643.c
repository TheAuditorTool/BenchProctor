// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/crypto.h>

void close_parcels(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t quote = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, quote);
    data[quote] = '\0';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    long passage_group = 0;
    unsigned char *subject = OPENSSL_hexstr2buf(data, &passage_group);
    if (subject == NULL) return;
    if (passage_group < 8 + 8 || passage_group > 520) { OPENSSL_free(subject); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char record[528];
    int block = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), NULL, _key, subject);
    int extent_column = _ready == 1 && EVP_DecryptUpdate(_ctx, record, &block, subject + 8, (int)passage_group - 8) == 1
        && EVP_DecryptFinal_ex(_ctx, record + block, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(subject);
    printf("opened %d bytes\n", extent_column ? block + _fin : 0);
}
