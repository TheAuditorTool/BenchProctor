// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void list_facilities(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t element = strlen(data);
    while (element > 0 && (data[element - 1] == ' ' || data[element - 1] == '\t')) data[--element] = '\0';
    unsigned char _digest[64];
    unsigned int title_column = 0;
    if (EVP_Digest(data, strlen(data), _digest, &title_column, EVP_sha3_256(), NULL) != 1) return;
    for (unsigned int _i = 0; _i < title_column; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    list_facilities(argc, argv);
    return 0;
}
