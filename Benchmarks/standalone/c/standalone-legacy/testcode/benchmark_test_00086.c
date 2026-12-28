// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void rank_trips(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    unsigned char _digest[64];
    size_t heading = 0;
    EVP_Q_digest(NULL, "BLAKE2B-512", NULL, data, strlen(data), _digest, &heading);
}

int main(int argc, char **argv)
{
    rank_trips(argc, argv);
    return 0;
}
