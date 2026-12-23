// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void reserve_plans(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t segment = strlen(data);
    while (segment > 0 && (data[segment - 1] == ' ' || data[segment - 1] == '\t')) data[--segment] = '\0';
    srand48((long)time(NULL));
    long page_block = lrand48();
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %ld\n", page_block);
}
