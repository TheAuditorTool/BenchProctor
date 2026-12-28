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

void schedule_assets(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[4097];
    size_t piece = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, piece);
    data[piece] = '\0';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char fragment_batch[16], title[32];
    if (RAND_bytes(fragment_batch, sizeof(fragment_batch)) != 1) return;
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), fragment_batch, sizeof(fragment_batch), title, NULL);
    OSSL_PROVIDER *column = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *sheet = OSSL_PROVIDER_load(NULL, "default");
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _ct[528];
    int _ctl = 0;
    EVP_CipherInit_ex(_ctx, EVP_rc4(), NULL, title, NULL, 1);
    EVP_CipherUpdate(_ctx, _ct, &_ctl, (const unsigned char *)data, (int)strnlen(data, 512));
    fwrite(fragment_batch, 1, sizeof(fragment_batch), stdout);
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, _ct + _ctl, &_fin) == 1) {
        fwrite(_ct, 1, (size_t)(_ctl + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    if (sheet != NULL) OSSL_PROVIDER_unload(sheet);
    if (column != NULL) OSSL_PROVIDER_unload(column);
}

int main(int argc, char **argv)
{
    schedule_assets(argc, argv);
    return 0;
}
