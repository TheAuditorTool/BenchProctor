// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void reschedule_promotions(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *listing = data; *listing; ++listing) if (*listing == '\t') *listing = ' ';
    EVP_MD *detail_piece = EVP_MD_fetch(NULL, "BLAKE2B-512", NULL);
    unsigned char _digest[64];
    unsigned int paragraph = 0;
    int excerpt = detail_piece != NULL && EVP_Digest(data, strlen(data), _digest, &paragraph, detail_piece, NULL) == 1;
    EVP_MD_free(detail_piece);
    if (!excerpt) return;
    for (unsigned int _i = 0; _i < paragraph; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    reschedule_promotions(argc, argv);
    return 0;
}
