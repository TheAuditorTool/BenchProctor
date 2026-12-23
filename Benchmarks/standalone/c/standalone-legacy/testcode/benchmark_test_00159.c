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

void reserve_drivers(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char column[16], _key[32];
    if (RAND_bytes(column, sizeof(column)) != 1) return;
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), column, sizeof(column), _key, NULL);
    OSSL_PROVIDER *cell_lot = OSSL_PROVIDER_load(NULL, "legacy");
    OSSL_PROVIDER *text = OSSL_PROVIDER_load(NULL, "default");
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char tile[528];
    int snapshot = 0;
    EVP_CipherInit_ex(_ctx, EVP_rc4(), NULL, _key, NULL, 1);
    EVP_CipherUpdate(_ctx, tile, &snapshot, (const unsigned char *)data, (int)strnlen(data, 512));
    fwrite(column, 1, sizeof(column), stdout);
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, tile + snapshot, &_fin) == 1) {
        fwrite(tile, 1, (size_t)(snapshot + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
    if (text != NULL) OSSL_PROVIDER_unload(text);
    if (cell_lot != NULL) OSSL_PROVIDER_unload(cell_lot);
}
