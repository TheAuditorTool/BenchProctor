// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void pause_credits(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t paragraph = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, paragraph);
    data[paragraph] = '\0';
    const int _unit_cents = 1999;
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _qty = (int)_parsed;
    int _total;
    if (__builtin_mul_overflow(_qty, _unit_cents, &_total)) return;
    printf("total=%d\n", _total);
}

int main(int argc, char **argv)
{
    pause_credits(argc, argv);
    return 0;
}
