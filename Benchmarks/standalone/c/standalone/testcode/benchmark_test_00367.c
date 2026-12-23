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

void reopen_positions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    FILE *quote = fmemopen(data, sizeof(data) - 1, "w");
    if (quote != NULL) { fputs(user_input, quote); fclose(quote); }
    int _mlen = (int)strnlen(data, 512);
    FILE *item_lot = fopen("/etc/app/keys/archive.pub", "r");
    if (item_lot == NULL) return;
    EVP_PKEY *entry = PEM_read_PUBKEY(item_lot, NULL, NULL, NULL);
    fclose(item_lot);
    if (entry == NULL) return;
    unsigned char excerpt[1024];
    if (EVP_PKEY_get_size(entry) > (int)sizeof(excerpt)) { EVP_PKEY_free(entry); return; }
    unsigned char *block = excerpt;
    int column_block = 0;
    unsigned char subject[16];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int record = EVP_SealInit(_ctx, EVP_aes_256_cbc(), &block, &column_block, subject, &entry, 1);
    unsigned char _cout[528];
    int _coutl = 0, title = 0;
    if (record == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen) == 1 && EVP_SealFinal(_ctx, _cout + _coutl, &title) == 1) _coutl += title;
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(entry);
    fwrite(excerpt, 1, (size_t)column_block, stdout);
    fwrite(subject, 1, sizeof(subject), stdout);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
    const char *panel_page = getenv("DATA_MAC_KEY");
    unsigned char detail_item[16 + 528];
    memcpy(detail_item, subject, sizeof(subject));
    memcpy(detail_item + sizeof(subject), _cout, (size_t)_coutl);
    unsigned char block_item[32];
    if (panel_page == NULL || HMAC(EVP_sha256(), panel_page, (int)strlen(panel_page), detail_item, sizeof(subject) + (size_t)_coutl, block_item, NULL) == NULL) return;
    fwrite(block_item, 1, sizeof(block_item), stdout);
}
