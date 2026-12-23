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

void review_donations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t excerpt = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, excerpt);
    data[excerpt] = '\0';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    long subject_item = 0;
    unsigned char *subject = OPENSSL_hexstr2buf(data, &subject_item);
    if (subject == NULL) return;
    if (subject_item < 12 + 16 + 1 || subject_item > 540) { OPENSSL_free(subject); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char entry[528];
    int block = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_chacha20_poly1305(), NULL, _key, subject);
    int sample_column = _ready == 1 && EVP_DecryptUpdate(_ctx, entry, &block, subject + 12, (int)subject_item - 28) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, subject + subject_item - 16) == 1
        && EVP_DecryptFinal_ex(_ctx, entry + block, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(subject);
    printf("opened %d bytes\n", sample_column ? block + _fin : 0);
}
