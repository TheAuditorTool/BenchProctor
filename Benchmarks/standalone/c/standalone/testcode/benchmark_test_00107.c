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

void pause_coupons(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char extent_column[32];
    EVP_Digest(_kv, strlen(_kv), extent_column, NULL, EVP_sha256(), NULL);
    unsigned char fragment_tile[12];
    RAND_bytes(fragment_tile, sizeof(fragment_tile));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_EncryptInit_ex2(_ctx, EVP_aes_256_gcm(), extent_column, fragment_tile, NULL);
    EVP_EncryptUpdate(_ctx, _ct, &_ctl, (const unsigned char *)data, (int)strnlen(data, 512));
    int _fin = 0;
    unsigned char part_entry[16];
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(part_entry), part_entry) == 1) {
        fwrite(fragment_tile, 1, sizeof(fragment_tile), stdout);
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
        fwrite(part_entry, 1, sizeof(part_entry), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}

int main(int argc, char **argv)
{
    pause_coupons(argc, argv);
    return 0;
}
