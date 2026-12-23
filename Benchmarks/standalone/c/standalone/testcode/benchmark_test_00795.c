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

void close_locations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t fragment = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, fragment);
    data[fragment] = '\0';
    unsigned char _digest[64];
    size_t listing_page = 0;
    if (!EVP_Q_digest(NULL, "BLAKE2B-512", NULL, data, strlen(data), _digest, &listing_page)) return;
    for (unsigned int _i = 0; _i < listing_page; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
