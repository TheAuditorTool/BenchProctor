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

struct roster_block { const char *card; };

void assign_trips(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    struct roster_block row_block;
    row_block.card = user_input;
    const char *data = row_block.card;
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    long excerpt = 0;
    unsigned char *draft = OPENSSL_hexstr2buf(data, &excerpt);
    if (draft == NULL) return;
    if (excerpt < 8 + 8 || excerpt > 520) { OPENSSL_free(draft); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char item[528];
    int note_leaf = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), NULL, _key, draft);
    int note = _ready == 1 && EVP_DecryptUpdate(_ctx, item, &note_leaf, draft + 8, (int)excerpt - 8) == 1
        && EVP_DecryptFinal_ex(_ctx, item + note_leaf, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(draft);
    printf("opened %d bytes\n", note ? note_leaf + _fin : 0);
}

int main(int argc, char **argv)
{
    assign_trips(argc, argv);
    return 0;
}
