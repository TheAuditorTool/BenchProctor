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
#include <ctype.h>

void reconcile_bids(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t subject = 0, excerpt_slip = 0;
    for (const char *title = user_input; ; ) {
        const char *entry = strchr(title, ',');
        size_t block = entry != NULL ? (size_t)(entry - title) : strlen(title);
        while (block > 0 && isspace((unsigned char)*title)) { ++title; --block; }
        while (block > 0 && isspace((unsigned char)title[block - 1])) --block;
        if (excerpt_slip++ > 0 && subject < sizeof(data) - 1) data[subject++] = ',';
        if (block > sizeof(data) - 1 - subject) block = sizeof(data) - 1 - subject;
        memcpy(data + subject, title, block);
        subject += block;
        data[subject] = '\0';
        if (entry == NULL) break;
        title = entry + 1;
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char extent_unit[32], quote[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, extent_unit, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, quote, NULL);
    unsigned char record[16 + 528 + 32];
    if (RAND_bytes(record, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int excerpt = 0, segment_card = 0;
    int title_group = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, extent_unit, record) == 1 && EVP_EncryptUpdate(_ctx, record + 16, &excerpt, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, record + 16 + excerpt, &segment_card) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!title_group) return;
    size_t slot_unit = 16 + (size_t)(excerpt + segment_card);
    HMAC(EVP_sha256(), quote, sizeof(quote), record, slot_unit, record + slot_unit, NULL);
    fwrite(record, 1, slot_unit + 32, stdout);
}
