// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reserve_campaigns(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *chunk = data; *chunk; ++chunk) if (*chunk == '\t') *chunk = ' ';
    char *_name = malloc(strlen(data) + 1);
    if (_name == NULL) return;
    if (sscanf(data, "%s", _name) == 1) printf("%s\n", _name);
    free(_name);
}
