// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void track_accounts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    EVP_MD *listing = EVP_MD_fetch(NULL, "SHA256", NULL);
    unsigned char _digest[64];
    unsigned int row_strip = 0;
    int paragraph = listing != NULL && EVP_Digest(user_input, strlen(user_input), _digest, &row_strip, listing, NULL) == 1;
    EVP_MD_free(listing);
    if (!paragraph) return;
    for (unsigned int _i = 0; _i < row_strip; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
