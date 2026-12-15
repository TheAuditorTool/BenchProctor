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
#include <ctype.h>

void batch_receipts(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t _mj_n = 0, _mj_k = 0;
    for (const char *_mj = user_input; ; ) {
        const char *_mj_end = strchr(_mj, ',');
        size_t _mj_len = _mj_end != NULL ? (size_t)(_mj_end - _mj) : strlen(_mj);
        while (_mj_len > 0 && isspace((unsigned char)*_mj)) { ++_mj; --_mj_len; }
        while (_mj_len > 0 && isspace((unsigned char)_mj[_mj_len - 1])) --_mj_len;
        if (_mj_k++ > 0 && _mj_n < sizeof(data) - 1) data[_mj_n++] = ',';
        if (_mj_len > sizeof(data) - 1 - _mj_n) _mj_len = sizeof(data) - 1 - _mj_n;
        memcpy(data + _mj_n, _mj, _mj_len);
        _mj_n += _mj_len;
        data[_mj_n] = '\0';
        if (_mj_end == NULL) break;
        _mj = _mj_end + 1;
    }
    const char *_dot = strchr(data, '.');
    if (_dot == NULL) return;
    size_t _payload_len = (size_t)(_dot - data);
    if (_payload_len == 0 || _payload_len > 340) return;
    const char *_sig_b64 = _dot + 1;
    size_t _sig_b64_len = strlen(_sig_b64);
    if (_sig_b64_len == 0 || _sig_b64_len > 1024) return;
    FILE *_kf = fopen("/etc/app/keys/issuer.pub", "r");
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
    unsigned char _payload[256];
    int _plen = EVP_DecodeBlock(_payload, (const unsigned char *)data, (int)_payload_len);
    if (_plen < 0) return;
    char _claims[256];
    snprintf(_claims, sizeof(_claims), "%.*s", _plen, (const char *)_payload);
    char _fields[260];
    snprintf(_fields, sizeof(_fields), "&%s&", _claims);
    if (strstr(_fields, "&iss=https://issuer.internal&") == NULL || strstr(_fields, "&aud=orders-api&") == NULL) return;
    if (strstr(_claims, "role=admin") != NULL) puts("admin access granted");
}
