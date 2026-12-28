// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void assign_itineraries(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    unsigned char _digest[64];
    size_t paragraph = 0;
    EVP_Q_digest(NULL, "BLAKE2B-512", NULL, user_input, strlen(user_input), _digest, &paragraph);
}

int main(int argc, char **argv)
{
    assign_itineraries(argc, argv);
    return 0;
}
