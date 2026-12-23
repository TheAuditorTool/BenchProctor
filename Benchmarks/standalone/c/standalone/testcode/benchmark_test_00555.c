// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void pin_vehicles(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    unsigned char _digest[64];
    unsigned int topic = 0;
    if (EVP_Digest(data, strlen(data), _digest, &topic, EVP_md5(), NULL) != 1) return;
    for (unsigned int _i = 0; _i < topic; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}
