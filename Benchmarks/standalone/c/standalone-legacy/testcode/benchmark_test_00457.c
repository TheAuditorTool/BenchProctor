// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void unlock_parcels(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *_sep = strstr(user_input, "://");
    if (_sep == NULL) return;
    putchar(_sep[3]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    unlock_parcels(argc, argv);
    return 0;
}
