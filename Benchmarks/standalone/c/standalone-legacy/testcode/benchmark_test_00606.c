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

void split_carts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    unsigned char item[12];
    RAND_bytes(item, sizeof(item));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_EncryptInit_ex2(_ctx, EVP_aes_256_gcm(), _key, item, NULL);
    EVP_EncryptUpdate(_ctx, _ct, &_ctl, (const unsigned char *)user_input, (int)strnlen(user_input, 512));
    int _fin = 0;
    unsigned char remark_record[16];
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(remark_record), remark_record) == 1) {
        fwrite(item, 1, sizeof(item), stdout);
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
        fwrite(remark_record, 1, sizeof(remark_record), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}

int main(int argc, char **argv)
{
    split_carts(argc, argv);
    return 0;
}
