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

void reserve_rosters(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char sheet[32];
    EVP_Digest(_kv, strlen(_kv), sheet, NULL, EVP_sha256(), NULL);
    unsigned char sheet_entry[12];
    RAND_bytes(sheet_entry, sizeof(sheet_entry));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_EncryptInit_ex(_ctx, EVP_aes_256_gcm(), NULL, sheet, sheet_entry);
    EVP_EncryptUpdate(_ctx, _ct, &_ctl, (const unsigned char *)data, (int)strnlen(data, 512));
    int _fin = 0;
    unsigned char field_strip[16];
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(field_strip), field_strip) == 1) {
        fwrite(sheet_entry, 1, sizeof(sheet_entry), stdout);
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
        fwrite(field_strip, 1, sizeof(field_strip), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}

int main(int argc, char **argv)
{
    reserve_rosters(argc, argv);
    return 0;
}
