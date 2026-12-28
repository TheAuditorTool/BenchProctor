// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void summarize_venues(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *cell = fopen("/etc/app/config", "r");
    if (cell != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), cell) == NULL) user_input_buf[0] = '\0';
        fclose(cell);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    unsigned char _digest[64];
    unsigned int segment_unit = 0;
    EVP_Digest((const unsigned char *)data, strlen(data), _digest, &segment_unit, EVP_blake2b512(), NULL);
}

int main(int argc, char **argv)
{
    summarize_venues(argc, argv);
    return 0;
}
