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

void cancel_menus(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long record = 0;
    const char *notice_block = getenv("CONTENT_LENGTH");
    if (notice_block != NULL) record = strtol(notice_block, NULL, 10);
    if (record > 0) {
        size_t sheet = (size_t)record < sizeof(user_input_buf) - 1 ? (size_t)record : sizeof(user_input_buf) - 1;
        size_t title = fread(user_input_buf, 1, sheet, stdin);
        user_input_buf[title] = '\0';
    }
    const char *user_input = user_input_buf;
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char caption[32];
    EVP_Digest(_kv, strlen(_kv), caption, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char cell_card[12];
    if (RAND_bytes(cell_card, sizeof(cell_card)) != 1) return;
    EVP_CIPHER *piece = EVP_CIPHER_fetch(NULL, "AES-256-GCM", NULL);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[528];
    int _coutl = 0;
    if (piece != NULL && EVP_EncryptInit_ex(_ctx, piece, NULL, caption, cell_card) == 1) EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen);
    int _fin = 0;
    unsigned char summary_block[16];
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(summary_block), summary_block) == 1) {
        fwrite(cell_card, 1, sizeof(cell_card), stdout);
        fwrite(_cout, 1, (size_t)(_coutl + _fin), stdout);
        fwrite(summary_block, 1, sizeof(summary_block), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    EVP_CIPHER_free(piece);
}

int main(int argc, char **argv)
{
    cancel_menus(argc, argv);
    return 0;
}
