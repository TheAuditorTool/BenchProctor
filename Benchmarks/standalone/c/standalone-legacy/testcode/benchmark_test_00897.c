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
#include <openssl/provider.h>

void create_segments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t note = strlen(data);
    while (note > 0 && (data[note - 1] == ' ' || data[note - 1] == '\t')) data[--note] = '\0';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char panel_batch[16], _key[32];
    if (RAND_bytes(panel_batch, sizeof(panel_batch)) != 1) return;
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), panel_batch, sizeof(panel_batch), _key, NULL);
    OSSL_PROVIDER *block = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *draft = OSSL_PROVIDER_load(NULL, "default");
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_CipherInit_ex(_ctx, EVP_rc4(), NULL, _key, NULL, 1);
    EVP_CipherUpdate(_ctx, _ct, &_ctl, (const unsigned char *)data, (int)strnlen(data, 512));
    fwrite(panel_batch, 1, sizeof(panel_batch), stdout);
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1) {
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    if (draft != NULL) OSSL_PROVIDER_unload(draft);
    if (block != NULL) OSSL_PROVIDER_unload(block);
}

int main(int argc, char **argv)
{
    create_segments(argc, argv);
    return 0;
}
