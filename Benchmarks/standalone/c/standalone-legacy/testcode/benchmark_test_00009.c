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

void approve_coupons(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *_src_fp = fopen("/tmp/data", "r");
    if (_src_fp != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), _src_fp) == NULL) user_input_buf[0] = '\0';
        fclose(_src_fp);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    long _blen = 0;
    unsigned char *_blob = OPENSSL_hexstr2buf(data, &_blen);
    if (_blob == NULL) return;
    if (_blen < 8 + 8 || _blen > 520) { OPENSSL_free(_blob); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _plain[528];
    int _plen = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_des_ede3_cbc(), NULL, _key, _blob);
    int _opened = _ready == 1 && EVP_DecryptUpdate(_ctx, _plain, &_plen, _blob + 8, (int)_blen - 8) == 1
        && EVP_DecryptFinal_ex(_ctx, _plain + _plen, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(_blob);
    printf("opened %d bytes\n", _opened ? _plen + _fin : 0);
}
