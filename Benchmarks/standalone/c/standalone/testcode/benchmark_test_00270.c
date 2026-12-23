// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void split_packages(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    EVP_MD *paragraph = EVP_MD_fetch(NULL, "MD5", NULL);
    unsigned char _digest[64];
    unsigned int quote_strip = 0;
    int fragment = paragraph != NULL && EVP_Digest(user_input, strlen(user_input), _digest, &quote_strip, paragraph, NULL) == 1;
    EVP_MD_free(paragraph);
    if (!fragment) return;
    for (unsigned int _i = 0; _i < quote_strip; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
