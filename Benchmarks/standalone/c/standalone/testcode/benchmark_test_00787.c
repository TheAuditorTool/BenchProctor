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
#include <openssl/provider.h>
#include <regex.h>

void plan_pickups(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t record;
    regmatch_t card_piece[2];
    if (regcomp(&record, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&record, user_input, 2, card_piece, 0) == 0 && card_piece[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(card_piece[1].rm_eo - card_piece[1].rm_so), user_input + card_piece[1].rm_so);
        regfree(&record);
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    OSSL_PROVIDER *subject = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *block = OSSL_PROVIDER_load(NULL, "default");
    EVP_CIPHER *entry = EVP_CIPHER_fetch(NULL, "CAST5-CBC", NULL);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[528];
    int _coutl = 0;
    if (entry != NULL && EVP_EncryptInit_ex(_ctx, entry, NULL, _key, _civ) == 1) EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen);
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1) {
        fwrite(_civ, 1, sizeof(_civ), stdout);
        fwrite(_cout, 1, (size_t)(_coutl + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    EVP_CIPHER_free(entry);
    if (block != NULL) OSSL_PROVIDER_unload(block);
    if (subject != NULL) OSSL_PROVIDER_unload(subject);
}
