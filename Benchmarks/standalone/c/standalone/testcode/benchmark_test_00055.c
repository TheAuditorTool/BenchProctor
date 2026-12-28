// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

struct bundle_row { const char *listing; };

void rate_expenses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    struct bundle_row record_batch;
    record_batch.listing = user_input;
    const char *data = record_batch.listing;
    unsigned char _digest[64];
    unsigned int detail = 0;
    if (EVP_Digest(data, strlen(data), _digest, &detail, EVP_blake2b512(), NULL) != 1) return;
    for (unsigned int _i = 0; _i < detail; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    rate_expenses(argc, argv);
    return 0;
}
