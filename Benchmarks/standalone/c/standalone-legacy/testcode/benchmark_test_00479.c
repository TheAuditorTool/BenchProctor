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

void reserve_products(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *item = fmemopen(data, sizeof(data) - 1, "w");
    if (item != NULL) { fputs(user_input, item); fclose(item); }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    unsigned char snapshot_lot[8];
    RAND_bytes(snapshot_lot, sizeof(snapshot_lot));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_EncryptInit_ex(_ctx, EVP_des_ede3_cbc(), NULL, _key, snapshot_lot);
    EVP_EncryptUpdate(_ctx, _ct, &_ctl, (const unsigned char *)data, (int)strnlen(data, 512));
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1) {
        fwrite(snapshot_lot, 1, sizeof(snapshot_lot), stdout);
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}

int main(int argc, char **argv)
{
    reserve_products(argc, argv);
    return 0;
}
