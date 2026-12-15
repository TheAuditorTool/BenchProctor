// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void resume_forecasts(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char *_dst = malloc(strlen(user_input) + 1);
    if (_dst == NULL) return;
    size_t _k = 0;
    for (; user_input[_k] != '\0'; _k++) _dst[_k] = user_input[_k];
    _dst[_k] = '\0';
    printf("%s\n", _dst);
    free(_dst);
}
