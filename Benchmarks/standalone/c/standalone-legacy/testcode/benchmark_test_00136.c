// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void detail_departments(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    const int _row_size = 64;
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _rows = (int)_parsed;
    int _slab_size = _rows * _row_size;
    void *_slab = NULL;
    if (posix_memalign(&_slab, 64, (size_t)_slab_size) == 0) free(_slab);
}

int main(int argc, char **argv)
{
    detail_departments(argc, argv);
    return 0;
}
