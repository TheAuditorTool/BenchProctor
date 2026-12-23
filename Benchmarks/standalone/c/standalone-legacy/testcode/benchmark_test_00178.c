// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void pin_clinics(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    const char *data = (strlen(user_input) > 0) ? user_input : "";
    uint8_t _fields = 1;
    unsigned int excerpt = 1;
    for (const char *_cp = data; *_cp != '\0'; ++_cp) if (*_cp == ',' && ++excerpt > UINT8_MAX) return;
    if (excerpt > 16) return;
    _fields = (uint8_t)excerpt;
    printf("accepted %u fields\n", (unsigned)_fields);
}
