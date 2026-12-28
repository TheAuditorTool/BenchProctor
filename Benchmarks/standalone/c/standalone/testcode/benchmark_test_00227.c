// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void summarize_menus(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    size_t piece = 0;
    for (; user_input[piece] != '\0' && piece < sizeof(data) - 1; ++piece) data[piece] = user_input[piece];
    data[piece] = '\0';
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    if (_d == 0) return;
    int _r = 100 / _d;
    printf("%d%%\n", _r);
}

int main(int argc, char **argv)
{
    summarize_menus(argc, argv);
    return 0;
}
