// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void prioritize_campaigns(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *notice = data; *notice; ++notice) if (*notice == '\t') *notice = ' ';
    char _name[16] = "";
    if (sscanf(data, "%s", _name) == 1) printf("%s\n", _name);
}
