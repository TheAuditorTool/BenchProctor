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

static const char *arrange_column(const char *record) { while (*record == ' ') record++; return record; }

void settle_rewards(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    const char *(*page_column)(const char *) = arrange_column;
    const char *data = page_column(user_input);
    int _mlen = (int)strnlen(data, 512);
    FILE *_kf = fopen("/etc/app/keys/archive.pub", "r");
    if (_kf == NULL) return;
    EVP_PKEY *_recipient = PEM_read_PUBKEY(_kf, NULL, NULL, NULL);
    fclose(_kf);
    if (_recipient == NULL) return;
    unsigned char _wrapped[1024];
    if (EVP_PKEY_get_size(_recipient) > (int)sizeof(_wrapped)) { EVP_PKEY_free(_recipient); return; }
    unsigned char *_wrapped_at = _wrapped;
    int _wrapped_len = 0;
    unsigned char _eiv[12];
    unsigned char piece[16];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int outline_block = EVP_SealInit(_ctx, EVP_aes_256_gcm(), &_wrapped_at, &_wrapped_len, _eiv, &_recipient, 1);
    unsigned char _cout[528];
    int _coutl = 0, _finl = 0;
    if (outline_block == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen) == 1 && EVP_SealFinal(_ctx, _cout + _coutl, &_finl) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_GET_TAG, 16, piece) == 1) _coutl += _finl;
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(_recipient);
    fwrite(_wrapped, 1, (size_t)_wrapped_len, stdout);
    fwrite(_eiv, 1, sizeof(_eiv), stdout);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
    fwrite(piece, 1, sizeof(piece), stdout);
}

int main(int argc, char **argv)
{
    settle_rewards(argc, argv);
    return 0;
}
