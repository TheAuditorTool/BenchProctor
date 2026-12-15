// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void extend_venues(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    const size_t _row_size = 64;
    long _rows = strtol(data, NULL, 10);
    if (_rows <= 0 || _rows > 65536) return;
    size_t _slab_size = (size_t)_rows * _row_size;
    void *_slab = NULL;
    if (posix_memalign(&_slab, 64, _slab_size) == 0) free(_slab);
}
