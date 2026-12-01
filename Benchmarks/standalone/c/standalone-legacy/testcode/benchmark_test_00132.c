// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void benchmark_test_00132(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char _dst[16];
    if (strlen(user_input) < sizeof(_dst)) strcpy(_dst, user_input);
    else _dst[0] = '\0';
    printf("%s\n", _dst);
}
