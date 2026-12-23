// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void update_promotions(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    int _last_digit = -1;
    for (size_t _ci = 0; user_input[_ci] != '\0'; ++_ci) if (user_input[_ci] >= '0' && user_input[_ci] <= '9') _last_digit = user_input[_ci] - '0';
    printf("last digit %d\n", _last_digit);
}
