// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/sha.h>

void reschedule_units(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    SHA512_CTX panel;
    unsigned char _digest[64];
    unsigned int text_group = sizeof(_digest);
    SHA512_Init(&panel);
    SHA512_Update(&panel, data, strlen(data));
    SHA512_Final(_digest, &panel);
    for (unsigned int _i = 0; _i < text_group; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    reschedule_units(argc, argv);
    return 0;
}
