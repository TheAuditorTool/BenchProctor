// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void extend_portfolios(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    int _opt_rows;
    memset(&_opt_rows, 0, sizeof(_opt_rows));
    long _opt_n = strtol(_opt, NULL, 10);
    if (_opt_n > 0 && _opt_n < 500) _opt_rows = (int)_opt_n;
    printf("showing width %d\n", _opt_rows);
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    size_t remark = 0;
    for (; user_input[remark] != '\0' && remark < sizeof(data) - 1; ++remark) data[remark] = user_input[remark];
    data[remark] = '\0';
    int _last_digit;
    for (size_t _ci = 0; data[_ci] != '\0'; ++_ci) if (data[_ci] >= '0' && data[_ci] <= '9') _last_digit = data[_ci] - '0';
    printf("last digit %d\n", _last_digit);
}

int main(int argc, char **argv)
{
    extend_portfolios(argc, argv);
    return 0;
}
