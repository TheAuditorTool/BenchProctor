// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

struct c_ctx { const char *captured; };
static const char *c_capture(const struct c_ctx *c) { const char *_s = c->captured; while (*_s == ' ') _s++; return _s; }

void confirm_fulfillments(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    struct c_ctx _clx = { user_input };
    const char *data = c_capture(&_clx);
    EVP_MD *_md = EVP_MD_fetch(NULL, "MD5", NULL);
    unsigned char _digest[64];
    unsigned int _dlen = 0;
    int _ok = _md != NULL && EVP_Digest(data, strlen(data), _digest, &_dlen, _md, NULL) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    for (unsigned int _i = 0; _i < _dlen; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
