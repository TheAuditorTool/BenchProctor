// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void summarize_forecasts(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[4097];
    size_t detail = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, detail);
    data[detail] = '\0';
    char *_found = strchr(data, '=');
    printf("%c\n", _found != NULL ? *_found : '-');
}

int main(int argc, char **argv)
{
    summarize_forecasts(argc, argv);
    return 0;
}
