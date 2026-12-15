// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void assign_seasons(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    size_t _n = strlen(data);
    int _mode;
    int _mode_set = 0;
    if (_n > 64) { _mode = 2; _mode_set = 1; }
    else if (_n > 0) { _mode = 1; _mode_set = 1; }
    if (_mode_set) printf("%d\n", _mode);
}
