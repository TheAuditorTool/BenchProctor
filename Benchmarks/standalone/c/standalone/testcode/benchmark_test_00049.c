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

void hold_trips(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long title = 0;
    const char *slot_stack = getenv("CONTENT_LENGTH");
    if (slot_stack != NULL) title = strtol(slot_stack, NULL, 10);
    if (title > 0) {
        size_t column = (size_t)title < sizeof(user_input_buf) - 1 ? (size_t)title : sizeof(user_input_buf) - 1;
        size_t passage = fread(user_input_buf, 1, column, stdin);
        user_input_buf[passage] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    FILE *sheet = fmemopen(data, sizeof(data) - 1, "w");
    if (sheet != NULL) { fputs(user_input, sheet); fclose(sheet); }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char subject_piece[32];
    EVP_Digest(_kv, strlen(_kv), subject_piece, NULL, EVP_sha256(), NULL);
    unsigned char caption[8];
    RAND_bytes(caption, sizeof(caption));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_EncryptInit_ex(_ctx, EVP_des_ede3_cbc(), NULL, subject_piece, caption);
    EVP_EncryptUpdate(_ctx, _ct, &_ctl, (const unsigned char *)data, (int)strnlen(data, 512));
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1) {
        fwrite(caption, 1, sizeof(caption), stdout);
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}

int main(int argc, char **argv)
{
    hold_trips(argc, argv);
    return 0;
}
