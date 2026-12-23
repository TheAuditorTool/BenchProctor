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
#include <regex.h>

void publish_inspections(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t quote;
    regmatch_t excerpt_stack[2];
    if (regcomp(&quote, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&quote, user_input, 2, excerpt_stack, 0) == 0 && excerpt_stack[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(excerpt_stack[1].rm_eo - excerpt_stack[1].rm_so), user_input + excerpt_stack[1].rm_so);
        regfree(&quote);
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char _civ[12];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    EVP_CIPHER *excerpt = EVP_CIPHER_fetch(NULL, "AES-256-GCM", NULL);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[528];
    int _coutl = 0;
    if (excerpt != NULL && EVP_EncryptInit_ex(_ctx, excerpt, NULL, _key, _civ) == 1) EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen);
    int _fin = 0;
    unsigned char record[16];
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(record), record) == 1) {
        fwrite(_civ, 1, sizeof(_civ), stdout);
        fwrite(_cout, 1, (size_t)(_coutl + _fin), stdout);
        fwrite(record, 1, sizeof(record), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    EVP_CIPHER_free(excerpt);
}
