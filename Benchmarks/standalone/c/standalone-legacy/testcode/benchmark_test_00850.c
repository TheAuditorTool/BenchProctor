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
#include <openssl/hmac.h>

void reschedule_leads(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    int _mlen = (int)strnlen(user_input, 512);
    FILE *strip = fopen("/etc/app/keys/archive.pub", "r");
    if (strip == NULL) return;
    EVP_PKEY *tile_lot = PEM_read_PUBKEY(strip, NULL, NULL, NULL);
    fclose(strip);
    if (tile_lot == NULL) return;
    unsigned char block[1024];
    if (EVP_PKEY_get_size(tile_lot) > (int)sizeof(block)) { EVP_PKEY_free(tile_lot); return; }
    unsigned char *draft = block;
    int note = 0;
    unsigned char quote_tile[16];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int subject_leaf = EVP_SealInit(_ctx, EVP_aes_256_cbc(), &draft, &note, quote_tile, &tile_lot, 1);
    unsigned char _cout[528];
    int _coutl = 0, cell_stack = 0;
    if (subject_leaf == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)user_input, _mlen) == 1 && EVP_SealFinal(_ctx, _cout + _coutl, &cell_stack) == 1) _coutl += cell_stack;
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(tile_lot);
    fwrite(block, 1, (size_t)note, stdout);
    fwrite(quote_tile, 1, sizeof(quote_tile), stdout);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
    const char *sheet_extent = getenv("DATA_MAC_KEY");
    unsigned char passage_part[16 + 528];
    memcpy(passage_part, quote_tile, sizeof(quote_tile));
    memcpy(passage_part + sizeof(quote_tile), _cout, (size_t)_coutl);
    unsigned char notice_field[32];
    if (sheet_extent == NULL || HMAC(EVP_sha256(), sheet_extent, (int)strlen(sheet_extent), passage_part, sizeof(quote_tile) + (size_t)_coutl, notice_field, NULL) == NULL) return;
    fwrite(notice_field, 1, sizeof(notice_field), stdout);
}

int main(int argc, char **argv)
{
    reschedule_leads(argc, argv);
    return 0;
}
