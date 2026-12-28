// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void notify_units(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *listing = data; *listing; ++listing) if (*listing == '\t') *listing = ' ';
    EVP_MD *block_extent = EVP_MD_fetch(NULL, "MD5", NULL);
    unsigned char _digest[64];
    unsigned int detail = 0;
    int tile = block_extent != NULL && EVP_Digest(data, strlen(data), _digest, &detail, block_extent, NULL) == 1;
    EVP_MD_free(block_extent);
    if (!tile) return;
    for (unsigned int _i = 0; _i < detail; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    notify_units(argc, argv);
    return 0;
}
