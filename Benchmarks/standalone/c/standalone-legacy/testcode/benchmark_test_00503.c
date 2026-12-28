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

struct journal_panel { const char *block; };
static const char *collect_piece(const struct journal_panel *tile_card) { const char *note = tile_card->block; while (*note == ' ') note++; return note; }

void publish_transfers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    struct journal_panel item = { user_input };
    const char *data = collect_piece(&item);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char draft[32], panel_slip[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, draft, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, panel_slip, NULL);
    unsigned char excerpt[16 + 528 + 32];
    if (RAND_bytes(excerpt, 16) != 1) return;
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int record_block = 0, fragment_row = 0;
    int note_part = EVP_EncryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, draft, excerpt) == 1 && EVP_EncryptUpdate(_ctx, excerpt + 16, &record_block, (const unsigned char *)data, (int)strnlen(data, 512)) == 1 && EVP_EncryptFinal_ex(_ctx, excerpt + 16 + record_block, &fragment_row) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    if (!note_part) return;
    size_t block_page = 16 + (size_t)(record_block + fragment_row);
    HMAC(EVP_sha256(), panel_slip, sizeof(panel_slip), excerpt, block_page, excerpt + block_page, NULL);
    fwrite(excerpt, 1, block_page + 32, stdout);
}

int main(int argc, char **argv)
{
    publish_transfers(argc, argv);
    return 0;
}
