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

void activate_registrations(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *entry = fopen("/etc/app/config", "r");
    if (entry != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), entry) == NULL) user_input_buf[0] = '\0';
        fclose(entry);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char sheet_record[32], title[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, sheet_record, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, title, NULL);
    unsigned char excerpt[16 + 528 + 32];
    if (RAND_bytes(excerpt, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int block = 0, topic_lot = 0;
    int record = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, sheet_record, excerpt) == 1 && EVP_EncryptUpdate(_ctx, excerpt + 16, &block, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, excerpt + 16 + block, &topic_lot) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!record) return;
    size_t subject = 16 + (size_t)(block + topic_lot);
    HMAC(EVP_sha256(), title, sizeof(title), excerpt, subject, excerpt + subject, NULL);
    fwrite(excerpt, 1, subject + 32, stdout);
}
