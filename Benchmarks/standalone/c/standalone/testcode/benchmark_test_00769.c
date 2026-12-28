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

void resume_portfolios(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    regex_t caption;
    regmatch_t quote_item[2];
    if (regcomp(&caption, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&caption, user_input, 2, quote_item, 0) == 0 && quote_item[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(quote_item[1].rm_eo - quote_item[1].rm_so), user_input + quote_item[1].rm_so);
        regfree(&caption);
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char sheet[32];
    EVP_Digest(_kv, strlen(_kv), sheet, NULL, EVP_sha256(), NULL);
    long passage = 0;
    unsigned char *record = OPENSSL_hexstr2buf(data, &passage);
    if (record == NULL) return;
    if (passage < 8 + 8 || passage > 520) { OPENSSL_free(record); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char segment_line[528];
    int title = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), NULL, sheet, record);
    int piece = _ready == 1 && EVP_DecryptUpdate(_ctx, segment_line, &title, record + 8, (int)passage - 8) == 1
        && EVP_DecryptFinal_ex(_ctx, segment_line + title, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(record);
    printf("opened %d bytes\n", piece ? title + _fin : 0);
}

int main(int argc, char **argv)
{
    resume_portfolios(argc, argv);
    return 0;
}
