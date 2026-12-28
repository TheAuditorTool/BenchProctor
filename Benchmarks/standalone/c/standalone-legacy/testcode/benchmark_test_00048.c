// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void show_projects(int argc, char **argv)
{
    (void)argc; (void)argv;
    char posting[256];
    posting[0] = '\0';
    if (fgets(posting, sizeof(posting), stdin) == NULL) posting[0] = '\0';
    posting[strcspn(posting, "\n")] = '\0';
    const char *user_input = posting;
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    const size_t _row_size = 64;
    long _rows = strtol(data, NULL, 10);
    if (_rows <= 0 || _rows > 65536) return;
    size_t _slab_size = (size_t)_rows * _row_size;
    void *_slab = NULL;
    if (posix_memalign(&_slab, 64, _slab_size) == 0) free(_slab);
}

int main(int argc, char **argv)
{
    show_projects(argc, argv);
    return 0;
}
