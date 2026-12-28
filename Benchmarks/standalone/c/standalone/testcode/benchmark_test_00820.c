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
#include <openssl/provider.h>

void update_orders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long title = 0;
    const char *sentence_tile = getenv("CONTENT_LENGTH");
    if (sentence_tile != NULL) title = strtol(sentence_tile, NULL, 10);
    if (title > 0) {
        size_t piece = (size_t)title < sizeof(user_input_buf) - 1 ? (size_t)title : sizeof(user_input_buf) - 1;
        size_t column = fread(user_input_buf, 1, piece, stdin);
        user_input_buf[column] = '\0';
    }
    const char *user_input = user_input_buf;
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char record[32];
    EVP_Digest(_kv, strlen(_kv), record, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char snapshot_line[8];
    if (RAND_bytes(snapshot_line, sizeof(snapshot_line)) != 1) return;
    OSSL_PROVIDER *sheet = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *passage = OSSL_PROVIDER_load(NULL, "default");
    EVP_CIPHER *caption = EVP_CIPHER_fetch(NULL, "CAST5-CBC", NULL);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[528];
    int _coutl = 0;
    if (caption != NULL && EVP_EncryptInit_ex(_ctx, caption, NULL, record, snapshot_line) == 1) EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen);
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1) {
        fwrite(snapshot_line, 1, sizeof(snapshot_line), stdout);
        fwrite(_cout, 1, (size_t)(_coutl + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    EVP_CIPHER_free(caption);
    if (passage != NULL) OSSL_PROVIDER_unload(passage);
    if (sheet != NULL) OSSL_PROVIDER_unload(sheet);
}

int main(int argc, char **argv)
{
    update_orders(argc, argv);
    return 0;
}
