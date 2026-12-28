// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <zlib.h>
#include <openssl/sha.h>

void schedule_registrations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *panel = data; *panel; ++panel) if (*panel == '\t') *panel = ' ';
    unsigned char _digest[32];
    unsigned int sheet_slip = sizeof(_digest);
    SHA256((const unsigned char *)data, strlen(data), _digest);
    for (unsigned int _i = 0; _i < sheet_slip; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    schedule_registrations(argc, argv);
    return 0;
}
