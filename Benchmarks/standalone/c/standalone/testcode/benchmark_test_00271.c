// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reserve_listings(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t memo = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, memo);
    data[memo] = '\0';
    dprintf(STDERR_FILENO, "login attempt user=%s\n", data);
}
