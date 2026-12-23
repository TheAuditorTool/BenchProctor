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

void schedule_transfers(int argc, char **argv)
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
    unsigned char fragment[16], _key[32];
    if (RAND_bytes(fragment, sizeof(fragment)) != 1) return;
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), fragment, sizeof(fragment), _key, NULL);
    unsigned char summary_group[12];
    RAND_bytes(summary_group, sizeof(summary_group));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char column[528];
    int strip = 0;
    EVP_CipherInit_ex(_ctx, EVP_aes_256_gcm(), NULL, _key, summary_group, 1);
    EVP_CipherUpdate(_ctx, column, &strip, (const unsigned char *)data, (int)strnlen(data, 512));
    fwrite(fragment, 1, sizeof(fragment), stdout);
    int _fin = 0;
    unsigned char snapshot[16];
    if (EVP_EncryptFinal_ex(_ctx, column + strip, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(snapshot), snapshot) == 1) {
        fwrite(summary_group, 1, sizeof(summary_group), stdout);
        fwrite(column, 1, (size_t)(strip + _fin), stdout);
        fwrite(snapshot, 1, sizeof(snapshot), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}
