// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void rate_prescriptions(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    long _parsed = strtol(user_input, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _d = (int)_parsed;
    int _r = 100 / _d;
    printf("%d%%\n", _r);
}

int main(int argc, char **argv)
{
    rate_prescriptions(argc, argv);
    return 0;
}
