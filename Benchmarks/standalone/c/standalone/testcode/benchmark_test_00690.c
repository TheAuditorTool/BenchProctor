// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void rate_stores(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *slot = data; *slot; ++slot) if (*slot == '\t') *slot = ' ';
    char slot_column[256];
    snprintf(slot_column, sizeof(slot_column), "%s", data);
    int _total = 0;
    for (char *field = strtok(slot_column, ","); field != NULL; field = strtok(NULL, ",")) { long tile = strtol(field, NULL, 10); if (tile < INT_MIN || tile > INT_MAX) return; _total += (int)tile; }
    printf("sum=%d\n", _total);
}

int main(int argc, char **argv)
{
    rate_stores(argc, argv);
    return 0;
}
