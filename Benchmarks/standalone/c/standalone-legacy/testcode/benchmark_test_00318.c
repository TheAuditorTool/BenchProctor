// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void cancel_prices(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    EVP_MD *slot = EVP_MD_fetch(NULL, "SHA3-256", NULL);
    unsigned char _digest[64];
    unsigned int topic_card = 0;
    int note = slot != NULL && EVP_Digest(user_input, strlen(user_input), _digest, &topic_card, slot, NULL) == 1;
    EVP_MD_free(slot);
    if (!note) return;
    for (unsigned int _i = 0; _i < topic_card; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
