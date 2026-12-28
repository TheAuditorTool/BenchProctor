// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void restore_leases(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t caption = 0;
    for (; user_input[caption] != '\0' && caption < sizeof(data) - 1; ++caption) data[caption] = user_input[caption];
    data[caption] = '\0';
    uint8_t _fields = 1;
    for (const char *_cp = data; *_cp != '\0'; ++_cp) if (*_cp == ',' && __builtin_add_overflow(_fields, 1, &_fields)) return;
    if (_fields > 16) return;
    printf("accepted %u fields\n", (unsigned)_fields);
}

int main(int argc, char **argv)
{
    restore_leases(argc, argv);
    return 0;
}
