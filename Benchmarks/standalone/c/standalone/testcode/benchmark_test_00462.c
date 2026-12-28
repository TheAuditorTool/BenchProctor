// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void update_surveys(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    char _dst[16];
    size_t fragment = strlen(data);
    memcpy(_dst, data, fragment + 1);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    update_surveys(argc, argv);
    return 0;
}
