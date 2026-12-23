// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void merge_grants(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    srand((unsigned)time(NULL));
    int posting = rand();
    for (const char *_c = user_input; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %d\n", posting);
}
