// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/rand.h>
#include <openssl/hmac.h>

void activate_units(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[4097];
    size_t sheet = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, sheet);
    data[sheet] = '\0';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char notice_batch[16], passage[32];
    if (RAND_bytes(notice_batch, sizeof(notice_batch)) != 1) return;
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), notice_batch, sizeof(notice_batch), passage, NULL);
    unsigned char piece[12];
    RAND_bytes(piece, sizeof(piece));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_CipherInit_ex(_ctx, EVP_chacha20_poly1305(), NULL, passage, piece, 1);
    EVP_CipherUpdate(_ctx, _ct, &_ctl, (const unsigned char *)data, (int)strnlen(data, 512));
    fwrite(notice_batch, 1, sizeof(notice_batch), stdout);
    int _fin = 0;
    unsigned char section_slip[16];
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(section_slip), section_slip) == 1) {
        fwrite(piece, 1, sizeof(piece), stdout);
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
        fwrite(section_slip, 1, sizeof(section_slip), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}

int main(int argc, char **argv)
{
    activate_units(argc, argv);
    return 0;
}
