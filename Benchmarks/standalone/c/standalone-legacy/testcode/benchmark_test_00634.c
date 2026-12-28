// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reserve_assets(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char *_dst = malloc(16);
    if (_dst) { if (strlen(user_input) < 16) strcpy(_dst, user_input); else _dst[0] = '\0'; printf("%s\n", _dst); free(_dst); }
}

int main(int argc, char **argv)
{
    reserve_assets(argc, argv);
    return 0;
}
