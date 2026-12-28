// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void approve_transfers(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char *_dst = malloc(strlen(data) + 1);
    if (_dst == NULL) return;
    strcpy(_dst, data);
    printf("%s\n", _dst);
    free(_dst);
}

int main(int argc, char **argv)
{
    approve_transfers(argc, argv);
    return 0;
}
