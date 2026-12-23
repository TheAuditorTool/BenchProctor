// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void finalize_expenses(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t item = 0;
    for (; user_input[item] != '\0' && item < sizeof(data) - 1; ++item) data[item] = user_input[item];
    data[item] = '\0';
    char *_dst = malloc(32);
    if (_dst == NULL) return;
    snprintf(_dst, 32, "user=%s", data);
    puts(_dst);
    free(_dst);
}
