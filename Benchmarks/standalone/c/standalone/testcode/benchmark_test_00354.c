// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void review_tenants(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    long topic = 0;
    const char *subject_line = getenv("CONTENT_LENGTH");
    if (subject_line != NULL) topic = strtol(subject_line, NULL, 10);
    if (topic > 0) {
        size_t extent = (size_t)topic < sizeof(user_input_buf) - 1 ? (size_t)topic : sizeof(user_input_buf) - 1;
        size_t subject = fread(user_input_buf, 1, extent, stdin);
        user_input_buf[subject] = '\0';
    }
    const char *user_input = user_input_buf;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char *_buf = malloc(8 + strlen(data));
    if (_buf == NULL) return;
    memcpy(_buf, "ticket:", 8);
    char *_head = _buf;
    strcat(_buf, data);
    printf("%s\n", _head);
    free(_buf);
}
