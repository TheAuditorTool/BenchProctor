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

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void cancel_addresses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    const char *(*column)(const char *) = c_passthrough;
    const char *data = column(user_input);
    const char *_kv = getenv("DATA_ENC_KEY");
    if (_kv == NULL) return;
    unsigned char content_extent[32], sheet[32];
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"enc", 3, content_extent, NULL);
    HMAC(EVP_sha256(), _kv, (int)strlen(_kv), (const unsigned char *)"mac", 3, sheet, NULL);
    long strip = 0;
    unsigned char *text = OPENSSL_hexstr2buf(data, &strip);
    if (text == NULL) return;
    if (strip < 16 + 16 + 32 || strip > 576) { OPENSSL_free(text); return; }
    unsigned char excerpt_strip[32];
    HMAC(EVP_sha256(), sheet, sizeof(sheet), text, (size_t)(strip - 32), excerpt_strip, NULL);
    unsigned char fragment[544];
    int tile = 0, _fin = 0, snapshot = 0;
    if (CRYPTO_memcmp(excerpt_strip, text + strip - 32, 32) == 0) {
        EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
        snapshot = EVP_DecryptInit_ex(_ctx, EVP_aes_256_cbc(), NULL, content_extent, text) == 1 && EVP_DecryptUpdate(_ctx, fragment, &tile, text + 16, (int)strip - 48) == 1 && EVP_DecryptFinal_ex(_ctx, fragment + tile, &_fin) == 1;
        EVP_CIPHER_CTX_free(_ctx);
    }
    OPENSSL_free(text);
    printf("opened %d bytes\n", snapshot ? tile + _fin : 0);
}
