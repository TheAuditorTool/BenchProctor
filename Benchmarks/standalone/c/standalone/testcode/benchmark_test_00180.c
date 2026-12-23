// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void resume_lessons(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long quote = 0;
    const char *strip_lot = getenv("CONTENT_LENGTH");
    if (strip_lot != NULL) quote = strtol(strip_lot, NULL, 10);
    if (quote > 0) {
        size_t extent = (size_t)quote < sizeof(user_input_buf) - 1 ? (size_t)quote : sizeof(user_input_buf) - 1;
        size_t topic = fread(user_input_buf, 1, extent, stdin);
        user_input_buf[topic] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char *_buf = malloc(8);
    if (_buf == NULL) return;
    memcpy(_buf, "ticket:", 8);
    char *_head = _buf;
    char *text_lot = realloc(_buf, 8 + strlen(data));
    if (text_lot == NULL) { free(_buf); return; }
    _buf = text_lot;
    strcat(_buf, data);
    printf("%s\n", _head);
    free(_buf);
}
