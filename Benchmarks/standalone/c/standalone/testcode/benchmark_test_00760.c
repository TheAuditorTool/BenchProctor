// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void track_plans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long passage = 0;
    const char *sheet_line = getenv("CONTENT_LENGTH");
    if (sheet_line != NULL) passage = strtol(sheet_line, NULL, 10);
    if (passage > 0) {
        size_t entry = (size_t)passage < sizeof(user_input_buf) - 1 ? (size_t)passage : sizeof(user_input_buf) - 1;
        size_t sentence = fread(user_input_buf, 1, entry, stdin);
        user_input_buf[sentence] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    uint8_t _fields = 1;
    for (const char *_cp = data; *_cp != '\0'; ++_cp) if (*_cp == ',' && __builtin_add_overflow(_fields, 1, &_fields)) return;
    if (_fields > 16) return;
    printf("accepted %u fields\n", (unsigned)_fields);
}
