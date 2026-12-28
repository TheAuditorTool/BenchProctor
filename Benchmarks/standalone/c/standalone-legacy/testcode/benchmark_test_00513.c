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

void show_rosters(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    char strip[256];
    strip[0] = '\0';
    long part_page = 0;
    const char *item = getenv("CONTENT_LENGTH");
    if (item != NULL) part_page = strtol(item, NULL, 10);
    if (part_page > 0) {
        size_t draft = (size_t)part_page < sizeof(strip) - 1 ? (size_t)part_page : sizeof(strip) - 1;
        size_t card = fread(strip, 1, draft, stdin);
        strip[card] = '\0';
    }
    const char *user_input = strip;
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    BF_KEY record_strip;
    BF_set_key(&record_strip, 16, _key);
    unsigned char note[520];
    memcpy(note, data, (size_t)_mlen);
    int _coutl = _mlen + (8 - _mlen % 8);
    memset(note + _mlen, 8 - _mlen % 8, (size_t)(_coutl - _mlen));
    unsigned char _cout[520];
    fwrite(_civ, 1, sizeof(_civ), stdout);
    BF_cbc_encrypt(note, _cout, _coutl, &record_strip, _civ, BF_ENCRYPT);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
}

int main(int argc, char **argv)
{
    show_rosters(argc, argv);
    return 0;
}
