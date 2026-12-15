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

void review_events(int argc, char **argv)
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
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    long _blen = 0;
    unsigned char *_blob = OPENSSL_hexstr2buf(data, &_blen);
    if (_blob == NULL) return;
    if (_blen < 12 + 16 + 1 || _blen > 540) { OPENSSL_free(_blob); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char _plain[528];
    int _plen = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_chacha20_poly1305(), NULL, _key, _blob);
    int _opened = _ready == 1 && EVP_DecryptUpdate(_ctx, _plain, &_plen, _blob + 12, (int)_blen - 28) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, _blob + _blen - 16) == 1
        && EVP_DecryptFinal_ex(_ctx, _plain + _plen, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(_blob);
    printf("opened %d bytes\n", _opened ? _plen + _fin : 0);
}
