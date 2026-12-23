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

void merge_wishlists(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char _key[32];
    EVP_Digest(_kv, strlen(_kv), _key, NULL, EVP_sha256(), NULL);
    long fragment = 0;
    unsigned char *listing_slip = OPENSSL_hexstr2buf(data, &fragment);
    if (listing_slip == NULL) return;
    if (fragment < 12 + 16 + 1 || fragment > 540) { OPENSSL_free(listing_slip); return; }
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    unsigned char sheet[528];
    int snapshot = 0, _fin = 0;
    int _ready = EVP_DecryptInit_ex(_ctx, EVP_aes_256_gcm(), NULL, _key, listing_slip);
    int text = _ready == 1 && EVP_DecryptUpdate(_ctx, sheet, &snapshot, listing_slip + 12, (int)fragment - 28) == 1
        && EVP_CIPHER_CTX_ctrl(_ctx, EVP_CTRL_GCM_SET_TAG, 16, listing_slip + fragment - 16) == 1
        && EVP_DecryptFinal_ex(_ctx, sheet + snapshot, &_fin) == 1;
    EVP_CIPHER_CTX_free(_ctx);
    OPENSSL_free(listing_slip);
    printf("opened %d bytes\n", text ? snapshot + _fin : 0);
}
