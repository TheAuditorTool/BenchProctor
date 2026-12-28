// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void track_tours(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    if (strncmp(data, "true", 4) != 0 && strncmp(data, "false", 5) != 0) return;
    const char *summary = strncmp(data, "true", 4) == 0 ? "true" : "false";
    dprintf(STDERR_FILENO, "login attempt user=%s\n", summary);
}

int main(int argc, char **argv)
{
    track_tours(argc, argv);
    return 0;
}
