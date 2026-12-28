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

void hold_invoices(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char title[32];
    EVP_Digest(_kv, strlen(_kv), title, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char passage_entry[8];
    if (RAND_bytes(passage_entry, sizeof(passage_entry)) != 1) return;
    OSSL_PROVIDER *sheet = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *column = OSSL_PROVIDER_load(NULL, "default");
    EVP_CIPHER *piece = EVP_CIPHER_fetch(NULL, "CAST5-CBC", NULL);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[528];
    int _coutl = 0;
    if (piece != NULL && EVP_EncryptInit_ex(_ctx, piece, NULL, title, passage_entry) == 1) EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen);
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1) {
        fwrite(passage_entry, 1, sizeof(passage_entry), stdout);
        fwrite(_cout, 1, (size_t)(_coutl + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    EVP_CIPHER_free(piece);
    if (column != NULL) OSSL_PROVIDER_unload(column);
    if (sheet != NULL) OSSL_PROVIDER_unload(sheet);
}

int main(int argc, char **argv)
{
    hold_invoices(argc, argv);
    return 0;
}
