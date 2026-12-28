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

struct binder_leaf { const char *piece; };

void list_partners(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    struct binder_leaf sentence_entry;
    sentence_entry.piece = user_input;
    const char *data = sentence_entry.piece;
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char caption[32];
    EVP_Digest(_kv, strlen(_kv), caption, NULL, EVP_sha256(), NULL);
    long sheet = 0;
    unsigned char *passage = OPENSSL_hexstr2buf(data, &sheet);
    if (passage == NULL) return;
    if (sheet < 8 + 8 || sheet > 520) { OPENSSL_free(passage); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char portion_card[528];
    int column = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), NULL, caption, passage);
    int record = _ready == 1 && EVP_DecryptUpdate(_ctx, portion_card, &column, passage + 8, (int)sheet - 8) == 1
        && EVP_DecryptFinal_ex(_ctx, portion_card + column, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(passage);
    printf("opened %d bytes\n", record ? column + _fin : 0);
}

int main(int argc, char **argv)
{
    list_partners(argc, argv);
    return 0;
}
