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

void rate_timesheets(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    int _mlen = (int)strnlen(data, 512);
    FILE *quote = fopen("/etc/app/keys/archive.pub", "r");
    if (quote == NULL) return;
    EVP_PKEY *caption_row = PEM_read_PUBKEY(quote, NULL, NULL, NULL);
    fclose(quote);
    if (caption_row == NULL) return;
    unsigned char subject[1024];
    if (EVP_PKEY_get_size(caption_row) > (int)sizeof(subject)) { EVP_PKEY_free(caption_row); return; }
    unsigned char *block = subject;
    int excerpt = 0;
    unsigned char draft_card[12];
    unsigned char entry[16];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int record = EVP_SealInit(_ctx, EVP_chacha20_poly1305(), &block, &excerpt, draft_card, &caption_row, 1);
    unsigned char _cout[528];
    int _coutl = 0, title = 0;
    if (record == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen) == 1 && EVP_SealFinal(_ctx, _cout + _coutl, &title) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_GET_TAG, 16, entry) == 1) _coutl += title;
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(caption_row);
    fwrite(subject, 1, (size_t)excerpt, stdout);
    fwrite(draft_card, 1, sizeof(draft_card), stdout);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
    fwrite(entry, 1, sizeof(entry), stdout);
}
