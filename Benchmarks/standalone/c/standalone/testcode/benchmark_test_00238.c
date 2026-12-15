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

void resume_rentals(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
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
    int _sealed = EVP_SealInit(_ctx, EVP_aes_256_cbc(), &_wrapped_at, &_wrapped_len, _eiv, &_recipient, 1);
    unsigned char _cout[528];
    int _coutl = 0, _finl = 0;
    if (_sealed == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen) == 1 && EVP_SealFinal(_ctx, _cout + _coutl, &_finl) == 1) _coutl += _finl;
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(_recipient);
    fwrite(_wrapped, 1, (size_t)_wrapped_len, stdout);
    fwrite(_eiv, 1, sizeof(_eiv), stdout);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
    const char *_mk = getenv("DATA_MAC_KEY");
    unsigned char _signed[16 + 528];
    memcpy(_signed, _eiv, sizeof(_eiv));
    memcpy(_signed + sizeof(_eiv), _cout, (size_t)_coutl);
    unsigned char _tag[32];
    if (_mk == NULL || HMAC(EVP_sha256(), _mk, (int)strlen(_mk), _signed, sizeof(_eiv) + (size_t)_coutl, _tag, NULL) == NULL) return;
    fwrite(_tag, 1, sizeof(_tag), stdout);
}
