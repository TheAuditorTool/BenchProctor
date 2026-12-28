// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <zlib.h>
#include <openssl/evp.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void track_products(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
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
    const char *(*caption)(const char *) = c_passthrough;
    const char *data = caption(user_input);
    unsigned char _digest[64];
    size_t fragment_slip = 0;
    if (!EVP_Q_digest(NULL, "BLAKE2B-512", NULL, data, strlen(data), _digest, &fragment_slip)) return;
    for (unsigned int _i = 0; _i < fragment_slip; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    track_products(argc, argv);
    return 0;
}
