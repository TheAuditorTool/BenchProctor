// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

static void c_url_decode(char *_dst, size_t _cap, const char *_src) { size_t _o = 0; for (; *_src != '\0' && _o + 1 < _cap; ++_src) { if (*_src == '%' && isxdigit((unsigned char)_src[1]) && isxdigit((unsigned char)_src[2])) { char _hex[3] = { _src[1], _src[2], '\0' }; _dst[_o++] = (char)strtol(_hex, NULL, 16); _src += 2; } else _dst[_o++] = *_src == '+' ? ' ' : *_src; } _dst[_o] = '\0'; }

void settle_pledges(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    c_url_decode(data, sizeof(data), user_input);
    char *_buf = malloc(8);
    if (_buf == NULL) return;
    memcpy(_buf, "ticket:", 8);
    char *_head = _buf;
    char *_grown = realloc(_buf, 8 + strlen(data));
    if (_grown == NULL) { free(_buf); return; }
    _buf = _grown;
    strcat(_buf, data);
    printf("%s\n", _head);
    free(_buf);
}
