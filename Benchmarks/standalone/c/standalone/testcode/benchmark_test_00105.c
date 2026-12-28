// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reassign_pickups(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[4097];
    size_t memo = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, memo);
    data[memo] = '\0';
    const char *_opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("sort order=%s\n", _opt_text);
    char *_dst = malloc(strlen(data) + 1);
    if (_dst) { strcpy(_dst, data); printf("%s\n", _dst); free(_dst); }
}

int main(int argc, char **argv)
{
    reassign_pickups(argc, argv);
    return 0;
}
