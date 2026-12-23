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
#include <regex.h>

void list_rosters(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t fragment;
    regmatch_t card_field[2];
    if (regcomp(&fragment, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&fragment, user_input, 2, card_field, 0) == 0 && card_field[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(card_field[1].rm_eo - card_field[1].rm_so), user_input + card_field[1].rm_so);
        regfree(&fragment);
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    unsigned char _iv[12];
    RAND_bytes(_iv, sizeof(_iv));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char snapshot[528];
    int text = 0;
    EVP_EncryptInit_ex2(_ctx, EVP_chacha20_poly1305(), _key, _iv, NULL);
    EVP_EncryptUpdate(_ctx, snapshot, &text, (const unsigned char *)data, (int)strnlen(data, 512));
    int _fin = 0;
    unsigned char tile[16];
    if (EVP_EncryptFinal_ex(_ctx, snapshot + text, &_fin) == 1 && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_AEAD_GET_TAG, sizeof(tile), tile) == 1) {
        fwrite(_iv, 1, sizeof(_iv), stdout);
        fwrite(snapshot, 1, (size_t)(text + _fin), stdout);
        fwrite(tile, 1, sizeof(tile), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}
