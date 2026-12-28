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

struct volume_extent { const char *column; };

void submit_bids(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    struct volume_extent draft_piece;
    draft_piece.column = user_input;
    const char *data = draft_piece.column;
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char passage[32];
    EVP_Digest(_kv, strlen(_kv), passage, NULL, EVP_sha256(), NULL);
    long piece = 0;
    unsigned char *sheet = OPENSSL_hexstr2buf(data, &piece);
    if (sheet == NULL) return;
    if (piece < 12 + 16 + 1 || piece > 540) { OPENSSL_free(sheet); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char chunk_page[528];
    int caption = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_chacha20_poly1305(), NULL, passage, sheet);
    int title = _ready == 1 && EVP_DecryptUpdate(_ctx, chunk_page, &caption, sheet + 12, (int)piece - 28) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, sheet + piece - 16) == 1
        && EVP_DecryptFinal_ex(_ctx, chunk_page + caption, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(sheet);
    printf("opened %d bytes\n", title ? caption + _fin : 0);
}

int main(int argc, char **argv)
{
    submit_bids(argc, argv);
    return 0;
}
