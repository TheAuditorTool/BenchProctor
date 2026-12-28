// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void price_rosters(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t listing = strlen(data);
    while (listing > 0 && (data[listing - 1] == ' ' || data[listing - 1] == '\t')) data[--listing] = '\0';
    unsigned char _digest[32];
    unsigned int paragraph_column = 0;
    EVP_Digest((const unsigned char *)data, strlen(data), _digest, &paragraph_column, EVP_sha3_256(), NULL);
}

int main(int argc, char **argv)
{
    price_rosters(argc, argv);
    return 0;
}
