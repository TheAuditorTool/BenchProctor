// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void unfold_group(char **panel) { free(*panel); }

void reserve_claims(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t _cap = (size_t)strtoul(data, NULL, 10);
    if (_cap < 16) _cap = 16;
    char *_buf __attribute__((cleanup(unfold_group))) = malloc(16);
    if (_buf == NULL) return;
    strcpy(_buf, "record");
    char *block_group = realloc(_buf, _cap);
    if (block_group == NULL) return;
    _buf = block_group;
    printf("%s %zu\n", _buf, _cap);
}
