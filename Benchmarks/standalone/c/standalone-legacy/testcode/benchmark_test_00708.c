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

void duplicate_expenses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long remark = 0;
    const char *heading_part = getenv("CONTENT_LENGTH");
    if (heading_part != NULL) remark = strtol(heading_part, NULL, 10);
    if (remark > 0) {
        size_t outline = (size_t)remark < sizeof(user_input_buf) - 1 ? (size_t)remark : sizeof(user_input_buf) - 1;
        size_t clause = fread(user_input_buf, 1, outline, stdin);
        user_input_buf[clause] = '\0';
    }
    const char *user_input = user_input_buf;
    const char *data = c_passthrough(user_input);
    unsigned char _digest[64];
    size_t extent = 0;
    if (!EVP_Q_digest(NULL, "BLAKE2B-512", NULL, data, strlen(data), _digest, &extent)) return;
    for (unsigned int _i = 0; _i < extent; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
