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

void duplicate_lessons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *subject = fmemopen(data, sizeof(data) - 1, "w");
    if (subject != NULL) { fputs(user_input, subject); fclose(subject); }
    int _mlen = (int)strnlen(data, 512);
    FILE *piece_leaf = fopen("/etc/app/keys/archive.pub", "r");
    if (piece_leaf == NULL) return;
    EVP_PKEY *block = PEM_read_PUBKEY(piece_leaf, NULL, NULL, NULL);
    fclose(piece_leaf);
    if (block == NULL) return;
    unsigned char record[1024];
    if (EVP_PKEY_get_size(block) > (int)sizeof(record)) { EVP_PKEY_free(block); return; }
    unsigned char *title = record;
    int block_group = 0;
    unsigned char excerpt[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int entry = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &title, &block_group, excerpt, &block, 1);
    unsigned char _cout[528];
    int _coutl = 0, quote = 0;
    if (entry == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen) == 1 && EVP_SealFinal(_ctx, _cout + _coutl, &quote) == 1) _coutl += quote;
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(block);
    fwrite(record, 1, (size_t)block_group, stdout);
    fwrite(excerpt, 1, sizeof(excerpt), stdout);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
}
