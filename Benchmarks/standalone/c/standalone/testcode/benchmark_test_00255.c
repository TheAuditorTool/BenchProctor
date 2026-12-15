// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void close_registrations(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    uint8_t _fields = 1;
    unsigned int _wide = 1;
    for (const char *_cp = user_input; *_cp != '\0'; ++_cp) if (*_cp == ',' && ++_wide > UINT8_MAX) return;
    if (_wide > 16) return;
    _fields = (uint8_t)_wide;
    printf("accepted %u fields\n", (unsigned)_fields);
}
