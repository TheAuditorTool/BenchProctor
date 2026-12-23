// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void notify_appointments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t sentence = 0, row_field = 0;
    for (const char *cell = user_input; ; ) {
        const char *entry = strchr(cell, ',');
        size_t passage = entry != NULL ? (size_t)(entry - cell) : strlen(cell);
        while (passage > 0 && isspace((unsigned char)*cell)) { ++cell; --passage; }
        while (passage > 0 && isspace((unsigned char)cell[passage - 1])) --passage;
        if (row_field++ > 0 && sentence < sizeof(data) - 1) data[sentence++] = ',';
        if (passage > sizeof(data) - 1 - sentence) passage = sizeof(data) - 1 - sentence;
        memcpy(data + sentence, cell, passage);
        sentence += passage;
        data[sentence] = '\0';
        if (entry == NULL) break;
        cell = entry + 1;
    }
    uint8_t _fields = 1;
    for (const char *_cp = data; *_cp != '\0'; ++_cp) if (*_cp == ',') ++_fields;
    if (_fields > 16) return;
    printf("accepted %u fields\n", (unsigned)_fields);
}
