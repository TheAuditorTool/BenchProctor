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

void pause_vouchers(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long _clen = 0;
    const char *_cl = getenv("CONTENT_LENGTH");
    if (_cl != NULL) _clen = strtol(_cl, NULL, 10);
    if (_clen > 0) {
        size_t _rn = (size_t)_clen < sizeof(user_input_buf) - 1 ? (size_t)_clen : sizeof(user_input_buf) - 1;
        size_t _got = fread(user_input_buf, 1, _rn, stdin);
        user_input_buf[_got] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char _fields[260];
    snprintf(_fields, sizeof(_fields), "&%s&", _claims);
    const char *_kid = strstr(_fields, "&kid=");
    if (_kid == NULL) return;
    _kid += 5;
    size_t _kid_len = strcspn(_kid, "&");
    if (_kid_len == 0 || _kid_len > 64 || strspn(_kid, "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-") < _kid_len) return;
    char _key_path[128];
    snprintf(_key_path, sizeof(_key_path), "/etc/app/keys/%.*s.pub", (int)_kid_len, _kid);
    const char *_sig_b64 = _dot + 1;
    size_t _sig_b64_len = strlen(_sig_b64);
    if (_sig_b64_len == 0 || _sig_b64_len > 1024) return;
    FILE *_kf = fopen(_key_path, "r");
    if (_kf == NULL) return;
    EVP_PKEY *_issuer = PEM_read_PUBKEY(_kf, NULL, NULL, NULL);
    fclose(_kf);
    if (_issuer == NULL) return;
    unsigned char _sig[772];
    int _sig_len = EVP_DecodeBlock(_sig, (const unsigned char *)_sig_b64, (int)_sig_b64_len);
    for (size_t _p = _sig_b64_len; _sig_len > 0 && _p > 0 && _sig_b64[_p - 1] == '='; --_p) --_sig_len;
    EVP_MD_CTX *_vctx = EVP_MD_CTX_new();
    int _valid = _sig_len > 0 && EVP_DigestVerifyInit(_vctx, NULL, EVP_sha256(), NULL, _issuer) == 1 && EVP_DigestVerify(_vctx, _sig, (size_t)_sig_len, (const unsigned char *)data, _payload_len) == 1;
    EVP_MD_CTX_free(_vctx);
    EVP_PKEY_free(_issuer);
    if (!_valid) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
