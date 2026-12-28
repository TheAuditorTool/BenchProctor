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

void reconcile_vendors(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *card = data; *card; ++card) if (*card == '\t') *card = ' ';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char notice_sheet[32], excerpt[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, notice_sheet, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, excerpt, NULL);
    unsigned char note[16 + 528 + 32];
    if (RAND_bytes(note, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int strip = 0, page_field = 0;
    int draft = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, notice_sheet, note) == 1 && EVP_EncryptUpdate(_ctx, note + 16, &strip, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, note + 16 + strip, &page_field) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!draft) return;
    size_t topic_item = 16 + (size_t)(strip + page_field);
    HMAC(EVP_sha256(), excerpt, sizeof(excerpt), note, topic_item, note + topic_item, NULL);
    fwrite(note, 1, topic_item + 32, stdout);
}

int main(int argc, char **argv)
{
    reconcile_vendors(argc, argv);
    return 0;
}
