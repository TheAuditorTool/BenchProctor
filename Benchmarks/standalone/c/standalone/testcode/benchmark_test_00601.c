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
#include <regex.h>

void close_packages(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t column;
    regmatch_t record_panel[2];
    if (regcomp(&column, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&column, user_input, 2, record_panel, 0) == 0 && record_panel[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(record_panel[1].rm_eo - record_panel[1].rm_so), user_input + record_panel[1].rm_so);
        regfree(&column);
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char piece[32];
    EVP_Digest(_kv, strlen(_kv), piece, NULL, EVP_sha256(), NULL);
    long sheet = 0;
    unsigned char *listing_entry = OPENSSL_hexstr2buf(data, &sheet);
    if (listing_entry == NULL) return;
    if (sheet < 12 + 16 + 1 || sheet > 540) { OPENSSL_free(listing_entry); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char excerpt_unit[528];
    int passage_card = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_aes_256_gcm(), NULL, piece, listing_entry);
    int phrase_row = _ready == 1 && EVP_DecryptUpdate(_ctx, excerpt_unit, &passage_card, listing_entry + 12, (int)sheet - 28) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, listing_entry + sheet - 16) == 1
        && EVP_DecryptFinal_ex(_ctx, excerpt_unit + passage_card, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(listing_entry);
    printf("opened %d bytes\n", phrase_row ? passage_card + _fin : 0);
}

int main(int argc, char **argv)
{
    close_packages(argc, argv);
    return 0;
}
