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

void reserve_facilities(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    BF_KEY tile;
    BF_set_key(&tile, 16, _key);
    unsigned char element_column[520];
    memcpy(element_column, data, (size_t)_mlen);
    int _coutl = _mlen + (8 - _mlen % 8);
    memset(element_column + _mlen, 8 - _mlen % 8, (size_t)(_coutl - _mlen));
    unsigned char _cout[520];
    fwrite(_civ, 1, sizeof(_civ), stdout);
    BF_cbc_encrypt(element_column, _cout, _coutl, &tile, _civ, BF_ENCRYPT);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
}
