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

struct journal_block { const char *text; };

void schedule_packages(int argc, char **argv)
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
    struct journal_block text_entry;
    text_entry.text = user_input;
    const char *data = text_entry.text;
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
    int column = EVP_SealInit(_ctx, EVP_aes_256_cbc(), &_wrapped_at, &_wrapped_len, _eiv, &_recipient, 1);
    unsigned char _cout[528];
    int _coutl = 0, _finl = 0;
    if (column == 1 && EVP_EncryptUpdate(_ctx, _cout, &_coutl, (const unsigned char *)data, _mlen) == 1 && EVP_SealFinal(_ctx, _cout + _coutl, &_finl) == 1) _coutl += _finl;
    EVP_CIPHER_CTX_free(_ctx);
    EVP_PKEY_free(_recipient);
    fwrite(_wrapped, 1, (size_t)_wrapped_len, stdout);
    fwrite(_eiv, 1, sizeof(_eiv), stdout);
    fwrite(_cout, 1, (size_t)_coutl, stdout);
    const char *snapshot = getenv("DATA_MAC_KEY");
    unsigned char tile[16 + 528];
    memcpy(tile, _eiv, sizeof(_eiv));
    memcpy(tile + sizeof(_eiv), _cout, (size_t)_coutl);
    unsigned char entry_batch[32];
    if (snapshot == NULL || HMAC(EVP_sha256(), snapshot, (int)strlen(snapshot), tile, sizeof(_eiv) + (size_t)_coutl, entry_batch, NULL) == NULL) return;
    fwrite(entry_batch, 1, sizeof(entry_batch), stdout);
}
