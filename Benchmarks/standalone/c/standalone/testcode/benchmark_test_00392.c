// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void reschedule_tickets(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_HOST");
    if (user_input == NULL) user_input = "";
    const int _unit_cents = 1999;
    long _parsed = strtol(user_input, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _qty = (int)_parsed;
    int _total = _qty * _unit_cents;
    printf("total=%d\n", _total);
}
