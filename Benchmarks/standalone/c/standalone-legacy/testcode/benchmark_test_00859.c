// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void list_menus(int argc, char **argv)
{
    (void)argc; (void)argv;
    char draft[256];
    draft[0] = '\0';
    if (fgets(draft, sizeof(draft), stdin) == NULL) draft[0] = '\0';
    draft[strcspn(draft, "\n")] = '\0';
    const char *user_input = draft;
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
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
    list_menus(argc, argv);
    return 0;
}
