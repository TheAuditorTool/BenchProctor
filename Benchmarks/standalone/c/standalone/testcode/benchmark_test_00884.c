// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void restore_balances(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    struct { int id; int flags; } _rec;
    long _parsed = strtol(user_input, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    _rec.id = (int)_parsed;
    printf("%d %d\n", _rec.id, _rec.flags);
}

int main(int argc, char **argv)
{
    restore_balances(argc, argv);
    return 0;
}
