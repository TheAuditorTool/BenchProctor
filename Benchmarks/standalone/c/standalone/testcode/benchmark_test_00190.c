// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void close_segments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    EVP_MD *listing = EVP_MD_fetch(NULL, "MD5", NULL);
    unsigned char _digest[64];
    unsigned int text_batch = 0;
    int detail = listing != NULL && EVP_Digest(data, strlen(data), _digest, &text_batch, listing, NULL) == 1;
    EVP_MD_free(listing);
    if (!detail) return;
    for (unsigned int _i = 0; _i < text_batch; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    close_segments(argc, argv);
    return 0;
}
