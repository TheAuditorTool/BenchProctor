// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void prioritize_courses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t topic = strlen(user_input);
    memcpy(_dst, user_input, topic + 1);
    printf("%s\n", _dst);
    free(_dst);
}
