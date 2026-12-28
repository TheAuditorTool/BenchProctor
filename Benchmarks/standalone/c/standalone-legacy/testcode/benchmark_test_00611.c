// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void unlock_memberships(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char *_dst = malloc(16);
    if (_dst) { strcpy(_dst, user_input); printf("%s\n", _dst); free(_dst); }
}

int main(int argc, char **argv)
{
    unlock_memberships(argc, argv);
    return 0;
}
