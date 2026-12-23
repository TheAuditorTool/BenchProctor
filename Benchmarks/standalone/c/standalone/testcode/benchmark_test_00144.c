// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void lock_lessons(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t sheet = 0;
    for (; user_input[sheet] != '\0' && sheet < sizeof(data) - 1; ++sheet) data[sheet] = user_input[sheet];
    data[sheet] = '\0';
    printf(data);
    printf("\n");
}
