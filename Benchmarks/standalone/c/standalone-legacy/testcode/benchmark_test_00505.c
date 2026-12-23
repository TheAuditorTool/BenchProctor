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

void restore_shifts(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/etc/app/config", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512] = "";
    regex_t text;
    regmatch_t row_extent[2];
    if (regcomp(&text, "^(.*)$", REG_EXTENDED) == 0) {
        if (regexec(&text, user_input, 2, row_extent, 0) == 0 && row_extent[1].rm_so >= 0) snprintf(data, sizeof(data), "%.*s", (int)(row_extent[1].rm_eo - row_extent[1].rm_so), user_input + row_extent[1].rm_so);
        regfree(&text);
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    unsigned char _iv[8];
    RAND_bytes(_iv, sizeof(_iv));
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char strip[528];
    int column = 0;
    EVP_EncryptInit_ex(_ctx, EVP_des_ede3_cbc(), NULL, _key, _iv);
    EVP_EncryptUpdate(_ctx, strip, &column, (const unsigned char *)data, (int)strnlen(data, 512));
    int _fin = 0;
    if (EVP_EncryptFinal_ex(_ctx, strip + column, &_fin) == 1) {
        fwrite(_iv, 1, sizeof(_iv), stdout);
        fwrite(strip, 1, (size_t)(column + _fin), stdout);
    }
    EVP_CIPHER_CTX_free(_ctx);
}
