// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void close_allocations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long part = 0;
    const char *memo_tile = getenv("CONTENT_LENGTH");
    if (memo_tile != NULL) part = strtol(memo_tile, NULL, 10);
    if (part > 0) {
        size_t content = (size_t)part < sizeof(user_input_buf) - 1 ? (size_t)part : sizeof(user_input_buf) - 1;
        size_t notice = fread(user_input_buf, 1, content, stdin);
        user_input_buf[notice] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512] = "";
    FILE *note = fmemopen(data, sizeof(data) - 1, "w");
    if (note != NULL) { fputs(user_input, note); fclose(note); }
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    free(_p);
    char _first = _p[0];
    printf("%c\n", _first);
}
