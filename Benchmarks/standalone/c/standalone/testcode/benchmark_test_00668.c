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

void track_grants(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    unsigned char _digest[32];
    size_t fragment = 0;
    if (!EVP_Q_digest(NULL, "SHA3-256", NULL, data, strlen(data), _digest, &fragment)) return;
    for (unsigned int _i = 0; _i < fragment; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
