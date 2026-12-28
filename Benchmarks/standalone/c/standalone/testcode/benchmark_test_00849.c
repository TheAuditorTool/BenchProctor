// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/sha.h>

struct scroll_row { const char *detail; };

void pin_refunds(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    struct scroll_row part_entry;
    part_entry.detail = user_input;
    const char *data = part_entry.detail;
    SHA512_CTX listing;
    unsigned char _digest[64];
    unsigned int clause = sizeof(_digest);
    SHA512_Init(&listing);
    SHA512_Update(&listing, data, strlen(data));
    SHA512_Final(_digest, &listing);
    for (unsigned int _i = 0; _i < clause; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    pin_refunds(argc, argv);
    return 0;
}
