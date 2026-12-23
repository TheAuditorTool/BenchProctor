// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void duplicate_timesheets(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *block = data; *block; ++block) if (*block == '\t') *block = ' ';
    char *_found = strchr(data, '=');
    printf("%c\n", _found != NULL ? *_found : '-');
}
