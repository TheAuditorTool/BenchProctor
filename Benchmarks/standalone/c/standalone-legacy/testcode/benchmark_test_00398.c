// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void extend_carriers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    const int _row_size = 64;
    long _parsed = strtol(data, NULL, 10);
    if (_parsed < INT_MIN || _parsed > INT_MAX) return;
    int _rows = (int)_parsed;
    int _slab_size;
    if (__builtin_mul_overflow(_rows, _row_size, &_slab_size) || _slab_size <= 0) return;
    void *_slab = NULL;
    if (posix_memalign(&_slab, 64, (size_t)_slab_size) == 0) free(_slab);
}

int main(int argc, char **argv)
{
    extend_carriers(argc, argv);
    return 0;
}
