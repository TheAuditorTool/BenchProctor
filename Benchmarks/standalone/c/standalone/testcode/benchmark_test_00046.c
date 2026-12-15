// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void duplicate_timesheets(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t _k = 0;
    for (; user_input[_k] != '\0'; _k++) _dst[_k] = user_input[_k];
    _dst[_k] = '\0';
    printf("%s\n", _dst);
    free(_dst);
}
