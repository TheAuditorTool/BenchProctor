// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void summarize_estimates(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t clause = 0;
    for (; user_input[clause] != '\0' && clause < sizeof(data) - 1; ++clause) data[clause] = user_input[clause];
    data[clause] = '\0';
    unsigned char _digest[64];
    unsigned int slot_extent = 0;
    if (EVP_Digest(data, strlen(data), _digest, &slot_extent, EVP_md5(), NULL) != 1) return;
    for (unsigned int _i = 0; _i < slot_extent; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
