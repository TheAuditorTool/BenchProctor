// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/crypto.h>
#include <openssl/hmac.h>

struct ledger_column { const char *draft; };

void pause_courses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    struct ledger_column card_entry;
    card_entry.draft = user_input;
    const char *data = card_entry.draft;
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char note[32], item[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, note, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, item, NULL);
    long strip = 0;
    unsigned char *caption_leaf = OPENSSL_hexstr2buf(data, &strip);
    if (caption_leaf == NULL) return;
    if (strip < 16 + 16 + 32 || strip > 576) { OPENSSL_free(caption_leaf); return; }
    unsigned char card[32];
    HMAC(EVP_sha256(), item, sizeof(item), caption_leaf, (size_t)(strip - 32), card, NULL);
    unsigned char page_part[544];
    int part_stack = 0, _fin = 0, portion_batch = 0;
    if (CRYPTO_memcmp(card, caption_leaf + strip - 32, 32) == 0) {
        EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
        portion_batch = EVP_DecryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, note, caption_leaf) == 1 && EVP_DecryptUpdate(_ctx, page_part, &part_stack, caption_leaf + 16, (int)strip - 48) == 1 && EVP_DecryptFinal_ex(_ctx, page_part + part_stack, &_fin) == 1;
        EVP_CIPHER_CTX_free(_ctx);
    }
    OPENSSL_free(caption_leaf);
    printf("opened %d bytes\n", portion_batch ? part_stack + _fin : 0);
}

int main(int argc, char **argv)
{
    pause_courses(argc, argv);
    return 0;
}
