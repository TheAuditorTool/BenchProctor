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

struct chronicle_row { const char *sheet; };
static const char *restate_entry(const struct chronicle_row *draft_record) { const char *record = draft_record->sheet; while (*record == ' ') record++; return record; }

void extend_reservations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    struct chronicle_row title = { user_input };
    const char *data = restate_entry(&title);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char passage[32];
    EVP_Digest(_kv, strlen(_kv), passage, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char clause_batch[8];
    if (RAND_bytes(clause_batch, sizeof(clause_batch)) != 1) return;
    BF_KEY column;
    BF_set_key(&column, 16, passage);
    unsigned char piece[520];
    memcpy(piece, data, (size_t)_mlen);
    int _coutl = _mlen + (8 - _mlen % 8);
    memset(piece + _mlen, 8 - _mlen % 8, (size_t)(_coutl - _mlen));
    unsigned char _cout[520];
    fwrite(clause_batch, 1, sizeof(clause_batch), stdout);
    BF_cbc_encrypt(piece, _cout, _coutl, &column, clause_batch, BF_ENCRYPT);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
}

int main(int argc, char **argv)
{
    extend_reservations(argc, argv);
    return 0;
}
