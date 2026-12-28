// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void prioritize_leases(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long cell = 0;
    const char *portion_part = getenv("CONTENT_LENGTH");
    if (portion_part != NULL) cell = strtol(portion_part, NULL, 10);
    if (cell > 0) {
        size_t heading = (size_t)cell < sizeof(user_input_buf) - 1 ? (size_t)cell : sizeof(user_input_buf) - 1;
        size_t title = fread(user_input_buf, 1, heading, stdin);
        user_input_buf[title] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    unsigned char _digest[64];
    unsigned int element = 0;
    if (EVP_Digest(data, strlen(data), _digest, &element, EVP_sha256(), NULL) != 1) return;
    for (unsigned int _i = 0; _i < element; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    prioritize_leases(argc, argv);
    return 0;
}
