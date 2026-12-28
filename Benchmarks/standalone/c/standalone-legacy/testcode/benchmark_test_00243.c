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

void pin_vendors(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *(*note)(const char *) = c_passthrough;
    const char *data = note(user_input);
    int _mlen = (int)strnlen(data, 512);
    FILE *field_page = fopen("/etc/app/keys/archive.pub", "r");
    if (field_page == NULL) return;
    EVP_PKEY *draft = PEM_read_PUBKEY(field_page, NULL, NULL, NULL);
    fclose(field_page);
    if (draft == NULL) return;
    unsigned char excerpt[1024];
    if (EVP_PKEY_get_size(draft) > (int)sizeof(excerpt)) { EVP_PKEY_free(draft); return; }
    unsigned char *card = excerpt;
    int row_extent = 0;
    unsigned char strip[12];
    unsigned char excerpt_line[16];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int portion_lot = EVP_SealInit(_ctx, EVP_aes_256_gcm(), &card, &row_extent, strip, &draft, 1);
    unsigned char _cout[528];
    int _coutl = 0, panel_leaf = 0;
    if (portion_lot == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen) == 1 && EVP_SealFinal(_ctx, _cout + _coutl, &panel_leaf) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_GET_TAG, 16, excerpt_line) == 1) _coutl += panel_leaf;
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(draft);
    fwrite(excerpt, 1, (size_t)row_extent, stdout);
    fwrite(strip, 1, sizeof(strip), stdout);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
    fwrite(excerpt_line, 1, sizeof(excerpt_line), stdout);
}

int main(int argc, char **argv)
{
    pin_vendors(argc, argv);
    return 0;
}
