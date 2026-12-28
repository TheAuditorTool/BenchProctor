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
#include <openssl/hmac.h>

void lock_customers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t block = strlen(data);
    while (block > 0 && (data[block - 1] == ' ' || data[block - 1] == '\t')) data[--block] = '\0';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char clause_panel[16], _key[32];
    if (RAND_bytes(clause_panel, sizeof(clause_panel)) != 1) return;
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), clause_panel, sizeof(clause_panel), _key, NULL);
    unsigned char card[12];
    RAND_bytes(card, sizeof(card));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_CipherInit_ex(_ctx, EVP_chacha20_poly1305(), NULL, _key, card, 1);
    EVP_CipherUpdate(_ctx, _ct, &_ctl, (const unsigned char *)data, (int)strnlen(data, 512));
    fwrite(clause_panel, 1, sizeof(clause_panel), stdout);
    int _fin = 0;
    unsigned char note[16];
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(note), note) == 1) {
        fwrite(card, 1, sizeof(card), stdout);
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
        fwrite(note, 1, sizeof(note), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}

int main(int argc, char **argv)
{
    lock_customers(argc, argv);
    return 0;
}
