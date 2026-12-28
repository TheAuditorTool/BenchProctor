// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/crypto.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void price_balances(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    long card = 0;
    unsigned char *caption_stack = OPENSSL_hexstr2buf(data, &card);
    if (caption_stack == NULL) return;
    if (card < 8 + 8 || card > 520) { OPENSSL_free(caption_stack); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char block[528];
    int item = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), NULL, _key, caption_stack);
    int note = _ready == 1 && EVP_DecryptUpdate(_ctx, block, &item, caption_stack + 8, (int)card - 8) == 1
        && EVP_DecryptFinal_ex(_ctx, block + item, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(caption_stack);
    printf("opened %d bytes\n", note ? item + _fin : 0);
}

int main(int argc, char **argv)
{
    price_balances(argc, argv);
    return 0;
}
