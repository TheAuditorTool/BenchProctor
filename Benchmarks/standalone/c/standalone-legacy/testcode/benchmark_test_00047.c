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
#include <openssl/hmac.h>

void update_prescriptions(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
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
    unsigned char _enc_key[32], _mac_key[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, _enc_key, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, _mac_key, NULL);
    long _blen = 0;
    unsigned char *_blob = OPENSSL_hexstr2buf(data, &_blen);
    if (_blob == NULL) return;
    if (_blen < 16 + 16 + 32 || _blen > 576) { OPENSSL_free(_blob); return; }
    unsigned char _tag[32];
    HMAC(EVP_sha256(), _mac_key, sizeof(_mac_key), _blob, (size_t)(_blen - 32), _tag, NULL);
    unsigned char _plain[544];
    int _plen = 0, _fin = 0, _opened = 0;
    if (CRYPTO_memcmp(_tag, _blob + _blen - 32, 32) == 0) {
        EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
        _opened = EVP_DecryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, _enc_key, _blob) == 1 && EVP_DecryptUpdate(_ctx, _plain, &_plen, _blob + 16, (int)_blen - 48) == 1 && EVP_DecryptFinal_ex(_ctx, _plain + _plen, &_fin) == 1;
        EVP_CIPHER_CTX_free(_ctx);
    }
    OPENSSL_free(_blob);
    printf("opened %d bytes\n", _opened ? _plen + _fin : 0);
}
