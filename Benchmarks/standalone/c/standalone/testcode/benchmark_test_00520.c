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
#include <openssl/blowfish.h>

void pin_loans(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *quote = fopen("/tmp/data", "r");
    if (quote != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), quote) == NULL) user_input_buf[0] = '\0';
        fclose(quote);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    unsigned char page_leaf[512];
    int block = EVP_DecodeBlock(page_leaf, (const unsigned char *)user_input, (int)strnlen(user_input, 680));
    char data[512];
    snprintf(data, sizeof(data), "%.*s", block > 0 ? block : 0, (const char *)page_leaf);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    BF_KEY entry;
    BF_set_key(&entry, 16, _key);
    unsigned char title[520];
    memcpy(title, data, (size_t)_mlen);
    int _coutl = _mlen + (8 - _mlen % 8);
    memset(title + _mlen, 8 - _mlen % 8, (size_t)(_coutl - _mlen));
    unsigned char _cout[520];
    fwrite(_civ, 1, sizeof(_civ), stdout);
    BF_cbc_encrypt(title, _cout, _coutl, &entry, _civ, BF_ENCRYPT);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
}
