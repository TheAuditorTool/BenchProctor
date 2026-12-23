// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void detail_deposits(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t note = 0;
    for (; user_input[note] != '\0' && note < sizeof(data) - 1; ++note) data[note] = user_input[note];
    data[note] = '\0';
    unsigned char _digest[64];
    unsigned int content_block = 0;
    if (EVP_Digest(data, strlen(data), _digest, &content_block, EVP_sha3_256(), NULL) != 1) return;
    for (unsigned int _i = 0; _i < content_block; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
