// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *deliver_piece(const char *cell) { while (*cell == ' ') cell++; return cell; }

void unlock_reservations(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *(*piece_item)(const char *) = deliver_piece;
    const char *data = piece_item(user_input);
    int _last_digit;
    for (size_t _ci = 0; data[_ci] != '\0'; ++_ci) if (data[_ci] >= '0' && data[_ci] <= '9') _last_digit = data[_ci] - '0';
    printf("last digit %d\n", _last_digit);
}
