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

void cancel_warranties(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char title[32];
    EVP_Digest(_kv, strlen(_kv), title, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(user_input, 512);
    unsigned char passage_piece[12];
    if (RAND_bytes(passage_piece, sizeof(passage_piece)) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[512];
    int _coutl = 0;
    if (EVP_EncryptInit(_ctx, EVP_aes_256_gcm(), title, passage_piece) == 1) EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)user_input, _mlen);
    int _fin = 0;
    unsigned char sheet[16];
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(sheet), sheet) == 1) {
        fwrite(passage_piece, 1, sizeof(passage_piece), stdout);
        fwrite(_cout, 1, (size_t)(_coutl + _fin), stdout);
        fwrite(sheet, 1, sizeof(sheet), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}

int main(int argc, char **argv)
{
    cancel_warranties(argc, argv);
    return 0;
}
