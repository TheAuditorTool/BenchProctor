// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void rate_balances(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    const char *_opt = (argc > 2) ? argv[2] : "";
    const char *outline = strncmp(_opt, "true", 4) == 0 ? "true" : "false";
    printf("sort order: %s\n", outline);
    dprintf(STDERR_FILENO, "login attempt user=%s\n", data);
}

int main(int argc, char **argv)
{
    rate_balances(argc, argv);
    return 0;
}
