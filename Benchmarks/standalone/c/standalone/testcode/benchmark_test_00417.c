// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

struct compendium_leaf { const char *listing; };

void reserve_positions(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    struct compendium_leaf quote_slip;
    quote_slip.listing = user_input;
    const char *data = quote_slip.listing;
    unsigned char _digest[64];
    unsigned int paragraph = 0;
    if (EVP_Digest(data, strlen(data), _digest, &paragraph, EVP_md5(), NULL) != 1) return;
    for (unsigned int _i = 0; _i < paragraph; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    reserve_positions(argc, argv);
    return 0;
}
