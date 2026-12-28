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
#include <pthread.h>

void reconcile_addresses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("REMOTE_USER");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    pthread_key_t block;
    if (pthread_key_create(&block, NULL) == 0) {
        if (pthread_setspecific(block, user_input) == 0) data = (const char *)pthread_getspecific(block);
        pthread_key_delete(block);
    }
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    int _mlen = (int)strnlen(data, 512);
    unsigned char _civ[8];
    if (RAND_bytes(_civ, sizeof(_civ)) != 1) return;
    BF_KEY fragment_line;
    BF_set_key(&fragment_line, 16, _key);
    unsigned char strip[520];
    memcpy(strip, data, (size_t)_mlen);
    int _coutl = _mlen + (8 - _mlen % 8);
    memset(strip + _mlen, 8 - _mlen % 8, (size_t)(_coutl - _mlen));
    unsigned char _cout[520];
    fwrite(_civ, 1, sizeof(_civ), stdout);
    BF_cbc_encrypt(strip, _cout, _coutl, &fragment_line, _civ, BF_ENCRYPT);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
}

int main(int argc, char **argv)
{
    reconcile_addresses(argc, argv);
    return 0;
}
