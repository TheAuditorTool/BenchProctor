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
#include <ctype.h>

void review_projects(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t strip = 0, content_block = 0;
    for (const char *block = user_input; ; ) {
        const char *item = strchr(block, ',');
        size_t excerpt = item != NULL ? (size_t)(item - block) : strlen(block);
        while (excerpt > 0 && isspace((unsigned char)*block)) { ++block; --excerpt; }
        while (excerpt > 0 && isspace((unsigned char)block[excerpt - 1])) --excerpt;
        if (content_block++ > 0 && strip < sizeof(data) - 1) data[strip++] = ',';
        if (excerpt > sizeof(data) - 1 - strip) excerpt = sizeof(data) - 1 - strip;
        memcpy(data + strip, block, excerpt);
        strip += excerpt;
        data[strip] = '\0';
        if (item == NULL) break;
        block = item + 1;
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char _civ[12];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    EVP_CIPHER *paragraph_row = EVP_CIPHER_fetch(NULL, "AES-256-GCM", NULL);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[528];
    int _coutl = 0;
    if (paragraph_row != NULL && EVP_EncryptInit_ex(_ctx, paragraph_row, NULL, _key, _civ) == 1) EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen);
    int _fin = 0;
    unsigned char note[16];
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(note), note) == 1) {
        fwrite(_civ, 1, sizeof(_civ), stdout);
        fwrite(_cout, 1, (size_t)(_coutl + _fin), stdout);
        fwrite(note, 1, sizeof(note), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    EVP_CIPHER_free(paragraph_row);
}

int main(int argc, char **argv)
{
    review_projects(argc, argv);
    return 0;
}
