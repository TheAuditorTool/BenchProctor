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

struct roster_row { const char *excerpt; };
static const char *gather_field(const struct roster_row *remark_extent) { const char *card = remark_extent->excerpt; while (*card == ' ') card++; return card; }

void reassign_lessons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    struct roster_row note = { user_input };
    const char *data = gather_field(&note);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    BF_KEY item;
    BF_set_key(&item, 16, _key);
    unsigned char phrase_batch[520];
    memcpy(phrase_batch, data, (size_t)_mlen);
    int _coutl = _mlen + (8 - _mlen % 8);
    memset(phrase_batch + _mlen, 8 - _mlen % 8, (size_t)(_coutl - _mlen));
    unsigned char _cout[520];
    fwrite(_civ, 1, sizeof(_civ), stdout);
    BF_cbc_encrypt(phrase_batch, _cout, _coutl, &item, _civ, BF_ENCRYPT);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
}

int main(int argc, char **argv)
{
    reassign_lessons(argc, argv);
    return 0;
}
