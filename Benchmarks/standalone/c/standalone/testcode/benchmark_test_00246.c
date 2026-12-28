// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void reopen_carts(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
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
    unsigned int clause = 0;
    EVP_Digest((const unsigned char *)data, strlen(data), _digest, &clause, EVP_blake2b512(), NULL);
}

int main(int argc, char **argv)
{
    reopen_carts(argc, argv);
    return 0;
}
