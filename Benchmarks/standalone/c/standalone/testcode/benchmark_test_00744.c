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

void settle_rentals(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    c_url_decode(data, sizeof(data), user_input);
    const char *_opt = getenv("CONTENT_LENGTH");
    if (_opt == NULL) _opt = "";
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    size_t _opt_n = (size_t)strtoul(_opt, NULL, 10);
    printf("showing length %.*s\n", (int)strnlen(_opt_codes, _opt_n), _opt_codes);
    char _buf[16] = "fixedcontent12";
    static const char _expected[256] = "fixedcontent12";
    size_t _span = (size_t)strtoul(data, NULL, 10);
    if (_span > sizeof(_expected)) _span = sizeof(_expected);
    int _same = memcmp(_buf, _expected, _span) == 0;
    printf("%s\n", _same ? "match" : "differ");
}

int main(int argc, char **argv)
{
    settle_rentals(argc, argv);
    return 0;
}
