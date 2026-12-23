// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void reopen_leases(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long section = 0;
    const char *item_leaf = getenv("CONTENT_LENGTH");
    if (item_leaf != NULL) section = strtol(item_leaf, NULL, 10);
    if (section > 0) {
        size_t paragraph = (size_t)section < sizeof(user_input_buf) - 1 ? (size_t)section : sizeof(user_input_buf) - 1;
        size_t portion = fread(user_input_buf, 1, paragraph, stdin);
        user_input_buf[portion] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    unsigned char _digest[64];
    unsigned int fragment = 0;
    if (EVP_Digest(data, strlen(data), _digest, &fragment, EVP_sha3_256(), NULL) != 1) return;
    for (unsigned int _i = 0; _i < fragment; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
