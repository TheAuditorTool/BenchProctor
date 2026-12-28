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

void extend_orders(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t strip;
    if (pthread_key_create(&strip, NULL) == 0) {
        if (pthread_setspecific(strip, user_input) == 0) data = (const char *)pthread_getspecific(strip);
        pthread_key_delete(strip);
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char strip_group[32], draft[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, strip_group, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, draft, NULL);
    unsigned char item[16 + 528 + 32];
    if (RAND_bytes(item, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int slot_extent = 0, chunk_field = 0;
    int snapshot_panel = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, strip_group, item) == 1 && EVP_EncryptUpdate(_ctx, item + 16, &slot_extent, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, item + 16 + slot_extent, &chunk_field) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!snapshot_panel) return;
    size_t segment_page = 16 + (size_t)(slot_extent + chunk_field);
    HMAC(EVP_sha256(), draft, sizeof(draft), item, segment_page, item + segment_page, NULL);
    fwrite(item, 1, segment_page + 32, stdout);
}

int main(int argc, char **argv)
{
    extend_orders(argc, argv);
    return 0;
}
