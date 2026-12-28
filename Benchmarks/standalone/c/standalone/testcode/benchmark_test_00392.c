// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void create_pickups(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t card = 0;
    for (; user_input[card] != '\0' && card < sizeof(data) - 1; ++card) data[card] = user_input[card];
    data[card] = '\0';
    uint8_t _fields = 1;
    for (const char *_cp = data; *_cp != '\0'; ++_cp) if (*_cp == ',') ++_fields;
    if (_fields > 16) return;
    printf("accepted %u fields\n", (unsigned)_fields);
}

int main(int argc, char **argv)
{
    create_pickups(argc, argv);
    return 0;
}
