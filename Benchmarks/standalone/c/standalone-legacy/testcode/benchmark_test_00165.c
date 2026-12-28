// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void plan_dispatches(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char _dst[16];
    size_t _n = strlen(user_input);
    memcpy(_dst, user_input, _n + 1);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    plan_dispatches(argc, argv);
    return 0;
}
