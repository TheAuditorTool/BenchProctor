// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void settle_courses(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    int _vals[8];
    int _idx = (int)(strtoul(data, NULL, 10) % 8);
    printf("v=%d\n", _vals[_idx]);
}
