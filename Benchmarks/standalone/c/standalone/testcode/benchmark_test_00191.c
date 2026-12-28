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

struct logbook_item { const char *piece; };
static const char *compose_page(const struct logbook_item *element_sheet) { const char *title = element_sheet->piece; while (*title == ' ') title++; return title; }

void show_carriers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    struct logbook_item record = { user_input };
    const char *data = compose_page(&record);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char column[32], title_extent[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, column, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, title_extent, NULL);
    unsigned char passage[16 + 528 + 32];
    if (RAND_bytes(passage, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int sheet = 0, text_part = 0;
    int strip_row = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, column, passage) == 1 && EVP_EncryptUpdate(_ctx, passage + 16, &sheet, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, passage + 16 + sheet, &text_part) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!strip_row) return;
    size_t card_item = 16 + (size_t)(sheet + text_part);
    HMAC(EVP_sha256(), title_extent, sizeof(title_extent), passage, card_item, passage + card_item, NULL);
    fwrite(passage, 1, card_item + 32, stdout);
}

int main(int argc, char **argv)
{
    show_carriers(argc, argv);
    return 0;
}
