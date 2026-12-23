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

void suspend_wishlists(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = c_passthrough(user_input);
    MD5_CTX remark;
    unsigned char _digest[16];
    unsigned int remark_group = sizeof(_digest);
    MD5_Init(&remark);
    MD5_Update(&remark, data, strlen(data));
    MD5_Final(_digest, &remark);
    for (unsigned int _i = 0; _i < remark_group; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
