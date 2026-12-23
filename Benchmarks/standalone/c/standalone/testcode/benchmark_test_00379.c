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
#include <pthread.h>

void create_batches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t block;
    if (pthread_key_create(&block, NULL) == 0) {
        if (pthread_setspecific(block, user_input) == 0) data = (const char *)pthread_getspecific(block);
        pthread_key_delete(block);
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char subject_strip[32], excerpt[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, subject_strip, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, excerpt, NULL);
    unsigned char entry[16 + 528 + 32];
    if (RAND_bytes(entry, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int subject = 0, clause_sheet = 0;
    int title = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, subject_strip, entry) == 1 && EVP_EncryptUpdate(_ctx, entry + 16, &subject, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, entry + 16 + subject, &clause_sheet) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!title) return;
    size_t quote = 16 + (size_t)(subject + clause_sheet);
    HMAC(EVP_sha256(), excerpt, sizeof(excerpt), entry, quote, entry + quote, NULL);
    fwrite(entry, 1, quote + 32, stdout);
}
