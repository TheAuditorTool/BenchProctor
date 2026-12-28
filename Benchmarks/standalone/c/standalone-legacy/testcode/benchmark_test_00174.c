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

void update_pickups(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    int _mlen = (int)strnlen(user_input, 512);
    FILE *card = fopen("/etc/app/keys/archive.pub", "r");
    if (card == NULL) return;
    EVP_PKEY *segment_panel = PEM_read_PUBKEY(card, NULL, NULL, NULL);
    fclose(card);
    if (segment_panel == NULL) return;
    unsigned char draft[1024];
    if (EVP_PKEY_get_size(segment_panel) > (int)sizeof(draft)) { EVP_PKEY_free(segment_panel); return; }
    unsigned char *item = draft;
    int block = 0;
    unsigned char card_strip[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int note = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &item, &block, card_strip, &segment_panel, 1);
    unsigned char _cout[528];
    int _coutl = 0, strip = 0;
    if (note == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)user_input, _mlen) == 1 && EVP_SealFinal(_ctx, _cout + _coutl, &strip) == 1) _coutl += strip;
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(segment_panel);
    fwrite(draft, 1, (size_t)block, stdout);
    fwrite(card_strip, 1, sizeof(card_strip), stdout);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
}

int main(int argc, char **argv)
{
    update_pickups(argc, argv);
    return 0;
}
