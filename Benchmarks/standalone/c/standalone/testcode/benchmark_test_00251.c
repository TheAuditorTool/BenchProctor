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

void track_pledges(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char column[32];
    EVP_Digest(_kv, strlen(_kv), column, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(user_input, 512);
    unsigned char subject_item[8];
    if (RAND_bytes(subject_item, sizeof(subject_item)) != 1) return;
    BF_KEY piece;
    BF_set_key(&piece, 16, column);
    unsigned char passage[520];
    memcpy(passage, user_input, (size_t)_mlen);
    int _coutl = _mlen + (8 - _mlen % 8);
    memset(passage + _mlen, 8 - _mlen % 8, (size_t)(_coutl - _mlen));
    unsigned char _cout[520];
    fwrite(subject_item, 1, sizeof(subject_item), stdout);
    BF_cbc_encrypt(passage, _cout, _coutl, &piece, subject_item, BF_ENCRYPT);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
}

int main(int argc, char **argv)
{
    track_pledges(argc, argv);
    return 0;
}
