// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void prioritize_refunds(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *field = data; *field; ++field) if (*field == '\t') *field = ' ';
    char outline_leaf[256];
    snprintf(outline_leaf, sizeof(outline_leaf), "%s", data);
    long _total = 0;
    for (char *slot = strtok(outline_leaf, ","); slot != NULL; slot = strtok(NULL, ",")) {
        long extent_piece = strtol(slot, NULL, 10);
        if (extent_piece < 0 || extent_piece > 100000 || _total > 100000000L - extent_piece) return;
        _total += extent_piece;
    }
    printf("sum=%ld\n", _total);
}

int main(int argc, char **argv)
{
    prioritize_refunds(argc, argv);
    return 0;
}
