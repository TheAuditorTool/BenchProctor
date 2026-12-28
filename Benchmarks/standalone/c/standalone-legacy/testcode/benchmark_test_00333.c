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
#include <ctype.h>

void reschedule_accounts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t item = 0, panel_block = 0;
    for (const char *note = user_input; ; ) {
        const char *draft = strchr(note, ',');
        size_t excerpt = draft != NULL ? (size_t)(draft - note) : strlen(note);
        while (excerpt > 0 && isspace((unsigned char)*note)) { ++note; --excerpt; }
        while (excerpt > 0 && isspace((unsigned char)note[excerpt - 1])) --excerpt;
        if (panel_block++ > 0 && item < sizeof(data) - 1) data[item++] = ',';
        if (excerpt > sizeof(data) - 1 - item) excerpt = sizeof(data) - 1 - item;
        memcpy(data + item, note, excerpt);
        item += excerpt;
        data[item] = '\0';
        if (draft == NULL) break;
        note = draft + 1;
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    OSSL_PROVIDER *text_strip = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *strip = OSSL_PROVIDER_load(NULL, "default");
    EVP_CIPHER *card = EVP_CIPHER_fetch(NULL, "CAST5-CBC", NULL);
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _cout[528];
    int _coutl = 0;
    if (card != NULL && EVP_EncryptInit_ex(_ctx, card, NULL, _key, _civ) == 1) EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen);
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _cout + _coutl, &_fin) == 1) {
        fwrite(_civ, 1, sizeof(_civ), stdout);
        fwrite(_cout, 1, (size_t)(_coutl + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    EVP_CIPHER_free(card);
    if (strip != NULL) OSSL_PROVIDER_unload(strip);
    if (text_strip != NULL) OSSL_PROVIDER_unload(text_strip);
}

int main(int argc, char **argv)
{
    reschedule_accounts(argc, argv);
    return 0;
}
