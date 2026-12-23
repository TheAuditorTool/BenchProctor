// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void settle_appointments(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    srand48((long)time(NULL));
    long element = lrand48();
    for (const char *_c = user_input; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %ld\n", element);
}
