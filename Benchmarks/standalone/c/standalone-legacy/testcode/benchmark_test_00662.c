// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void rank_enrollments(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t _n = strlen(data);
    if (_n > 15) _n = 15;
    memcpy(_dst, data, _n);
    _dst[_n] = '\0';
    printf("%s\n", _dst);
    free(_dst);
}
