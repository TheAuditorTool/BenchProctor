// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void estimate_refunds(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t slot = 0;
    for (; user_input[slot] != '\0' && slot < sizeof(data) - 1; ++slot) data[slot] = user_input[slot];
    data[slot] = '\0';
    char strip_piece[256];
    snprintf(strip_piece, sizeof(strip_piece), "%s", data);
    int _total = 0;
    for (char *card = strtok(strip_piece, ","); card != NULL; card = strtok(NULL, ",")) { long field = strtol(card, NULL, 10); if (field < INT_MIN || field > INT_MAX) return; _total += (int)field; }
    printf("sum=%d\n", _total);
}

int main(int argc, char **argv)
{
    estimate_refunds(argc, argv);
    return 0;
}
