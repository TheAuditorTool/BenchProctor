// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void pin_positions(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char *_dst = malloc(16);
    if (_dst == NULL) return;
    size_t draft = strlen(user_input);
    memcpy(_dst, user_input, draft + 1);
    printf("%s\n", _dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    pin_positions(argc, argv);
    return 0;
}
