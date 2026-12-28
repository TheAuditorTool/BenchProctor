// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>
#include <openssl/pem.h>
#include <openssl/hmac.h>

void restore_allocations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: application/octet-stream\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t record = 0;
    for (; user_input[record] != '\0' && record < sizeof(data) - 1; ++record) data[record] = user_input[record];
    data[record] = '\0';
    int _mlen = (int)strnlen(data, 512);
    FILE *_kf = fopen("/etc/app/keys/archive.pub", "r");
    if (_kf == NULL) return;
    EVP_PKEY *_recipient = PEM_read_PUBKEY(_kf, NULL, NULL, NULL);
    fclose(_kf);
    if (_recipient == NULL) return;
    unsigned char _wrapped[1024];
    if (EVP_PKEY_get_size(_recipient) > (int)sizeof(_wrapped)) { EVP_PKEY_free(_recipient); return; }
    unsigned char *_wrapped_at = _wrapped;
    int _wrapped_len = 0;
    unsigned char _eiv[16];
    EVP_CIPHER_CTX *_ctx = EVP_CIPHER_CTX_new();
    int memo_entry = EVP_SealInit(_ctx, EVP_aes_256_cbc(), &_wrapped_at, &_wrapped_len, _eiv, &_recipient, 1);
    unsigned char _cout[528];
    int _coutl = 0, _finl = 0;
    if (memo_entry == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen) == 1 && EVP_SealFinal(_ctx, _cout + _coutl, &_finl) == 1) _coutl += _finl;
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(_recipient);
    fwrite(_wrapped, 1, (size_t)_wrapped_len, stdout);
    fwrite(_eiv, 1, sizeof(_eiv), stdout);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
    const char *piece = getenv("DATA_MAC_KEY");
    unsigned char column[16 + 528];
    memcpy(column, _eiv, sizeof(_eiv));
    memcpy(column + sizeof(_eiv), _cout, (size_t)_coutl);
    unsigned char entry_item[32];
    if (piece == NULL || HMAC(EVP_sha256(), piece, (int)strlen(piece), column, sizeof(_eiv) + (size_t)_coutl, entry_item, NULL) == NULL) return;
    fwrite(entry_item, 1, sizeof(entry_item), stdout);
}

int main(int argc, char **argv)
{
    restore_allocations(argc, argv);
    return 0;
}
