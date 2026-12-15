// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <sys/random.h>
#include <openssl/evp.h>

void review_contacts(int argc, char **argv)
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
    unsigned char _b64[512];
    int _b64n = EVP_DecodeBlock(_b64, (const unsigned char *)user_input, (int)strnlen(user_input, 680));
    char data[512];
    snprintf(data, sizeof(data), "%.*s", _b64n > 0 ? _b64n : 0, (const char *)_b64);
    unsigned char _rnd[16];
    if (getrandom(_rnd, sizeof(_rnd), 0) != (ssize_t)sizeof(_rnd)) return;
    char _hex[33];
    for (int _i = 0; _i < 16; _i++) snprintf(_hex + 2 * _i, 3, "%02x", _rnd[_i]);
    printf("token for %s: %s\n", data, _hex);
}
