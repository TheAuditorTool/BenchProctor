// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void reschedule_tours(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    unsigned char _digest[32];
    unsigned int sample = 0;
    EVP_Digest((const unsigned char *)user_input, strlen(user_input), _digest, &sample, EVP_sha3_256(), NULL);
}

int main(int argc, char **argv)
{
    reschedule_tours(argc, argv);
    return 0;
}
