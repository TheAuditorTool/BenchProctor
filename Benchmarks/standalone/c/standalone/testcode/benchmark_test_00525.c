// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/pem.h>

void split_batches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    int _mlen = (int)strnlen(data, 512);
    FILE *record = fopen("/etc/app/keys/archive.pub", "r");
    if (record == NULL) return;
    EVP_PKEY *sample_tile = PEM_read_PUBKEY(record, NULL, NULL, NULL);
    fclose(record);
    if (sample_tile == NULL) return;
    unsigned char block[1024];
    if (EVP_PKEY_get_size(sample_tile) > (int)sizeof(block)) { EVP_PKEY_free(sample_tile); return; }
    unsigned char *entry = block;
    int excerpt = 0;
    unsigned char notice_item[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int title = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &entry, &excerpt, notice_item, &sample_tile, 1);
    unsigned char _cout[528];
    int _coutl = 0, quote = 0;
    if (title == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen) == 1 && EVP_SealFinal(_ctx, _cout + _coutl, &quote) == 1) _coutl += quote;
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(sample_tile);
    fwrite(block, 1, (size_t)excerpt, stdout);
    fwrite(notice_item, 1, sizeof(notice_item), stdout);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
}
