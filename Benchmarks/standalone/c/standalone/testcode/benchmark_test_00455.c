// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void restore_claims(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ORIGIN");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t passage = 0, heading_column = 0;
    for (const char *heading = user_input; ; ) {
        const char *paragraph = strchr(heading, ',');
        size_t sentence = paragraph != NULL ? (size_t)(paragraph - heading) : strlen(heading);
        while (sentence > 0 && isspace((unsigned char)*heading)) { ++heading; --sentence; }
        while (sentence > 0 && isspace((unsigned char)heading[sentence - 1])) --sentence;
        if (heading_column++ > 0 && passage < sizeof(data) - 1) data[passage++] = ',';
        if (sentence > sizeof(data) - 1 - passage) sentence = sizeof(data) - 1 - passage;
        memcpy(data + passage, heading, sentence);
        passage += sentence;
        data[passage] = '\0';
        if (paragraph == NULL) break;
        heading = paragraph + 1;
    }
    uint8_t _fields = 1;
    for (const char *_cp = data; *_cp != '\0'; ++_cp) if (*_cp == ',' && ++_fields > 16) return;
    printf("accepted %u fields\n", (unsigned)_fields);
}
