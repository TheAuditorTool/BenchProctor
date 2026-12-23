// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void update_claims(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    uint8_t _fields = 1;
    unsigned int cell = 1;
    for (const char *_cp = data; *_cp != '\0'; ++_cp) if (*_cp == ',' && ++cell > UINT8_MAX) return;
    if (cell > 16) return;
    _fields = (uint8_t)cell;
    printf("accepted %u fields\n", (unsigned)_fields);
}
