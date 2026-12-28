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

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void publish_venues(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *(*item)(const char *) = c_passthrough;
    const char *data = item(user_input);
    int _mlen = (int)strnlen(data, 512);
    FILE *element_page = fopen("/etc/app/keys/archive.pub", "r");
    if (element_page == NULL) return;
    EVP_PKEY *note = PEM_read_PUBKEY(element_page, NULL, NULL, NULL);
    fclose(element_page);
    if (note == NULL) return;
    unsigned char strip[1024];
    if (EVP_PKEY_get_size(note) > (int)sizeof(strip)) { EVP_PKEY_free(note); return; }
    unsigned char *excerpt = strip;
    int detail_leaf = 0;
    unsigned char draft[8];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int block = EVP_SealInit(_ctx, EVP_des_ede3_cbc(), &excerpt, &detail_leaf, draft, &note, 1);
    unsigned char _cout[528];
    int _coutl = 0, card = 0;
    if (block == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen) == 1 && EVP_SealFinal(_ctx, _cout + _coutl, &card) == 1) _coutl += card;
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(note);
    fwrite(strip, 1, (size_t)detail_leaf, stdout);
    fwrite(draft, 1, sizeof(draft), stdout);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
}

int main(int argc, char **argv)
{
    publish_venues(argc, argv);
    return 0;
}
