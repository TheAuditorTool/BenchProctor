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

void transfer_appointments(int argc, char **argv)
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
    long block = 0;
    unsigned char *detail_part = OPENSSL_hexstr2buf(data, &block);
    if (detail_part == NULL) return;
    if (block < 12 + 16 + 1 || block > 540) { OPENSSL_free(detail_part); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char excerpt[528];
    int sheet_block = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_chacha20_poly1305(), NULL, _key, detail_part);
    int card_panel = _ready == 1 && EVP_DecryptUpdate(_ctx, excerpt, &sheet_block, detail_part + 12, (int)block - 28) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, detail_part + block - 16) == 1
        && EVP_DecryptFinal_ex(_ctx, excerpt + sheet_block, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(detail_part);
    printf("opened %d bytes\n", card_panel ? sheet_block + _fin : 0);
}

int main(int argc, char **argv)
{
    transfer_appointments(argc, argv);
    return 0;
}
