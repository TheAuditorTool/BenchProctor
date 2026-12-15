// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void suspend_collections(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    if (fgets(user_input_buf, sizeof(user_input_buf), stdin) == NULL) user_input_buf[0] = '\0';
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    char *_buf = malloc(8);
    if (_buf == NULL) return;
    memcpy(_buf, "ticket:", 8);
    char *_head = _buf;
    char *_grown = realloc(_buf, 8 + strlen(data));
    if (_grown == NULL) { free(_buf); return; }
    _buf = _grown;
    _head = _buf;
    strcat(_buf, data);
    printf("%s\n", _head);
    free(_buf);
}
