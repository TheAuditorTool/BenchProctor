// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/md5.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void close_tasks(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    const char *(*_fn)(const char *) = c_passthrough;
    const char *data = _fn(user_input);
    MD5_CTX _md5ctx;
    unsigned char _digest[16];
    unsigned int _dlen = sizeof(_digest);
    MD5_Init(&_md5ctx);
    MD5_Update(&_md5ctx, data, strlen(data));
    MD5_Final(_digest, &_md5ctx);
    for (unsigned int _i = 0; _i < _dlen; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
