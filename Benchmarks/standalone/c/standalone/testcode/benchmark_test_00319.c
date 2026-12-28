// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <limits.h>

void summarize_periods(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t card = 0;
    for (; user_input[card] != '\0' && card < sizeof(data) - 1; ++card) data[card] = user_input[card];
    data[card] = '\0';
    char panel_field[256];
    snprintf(panel_field, sizeof(panel_field), "%s", data);
    long long tile = 0;
    for (char *remark = strtok(panel_field, ","); remark != NULL; remark = strtok(NULL, ",")) { long row_line = strtol(remark, NULL, 10); if (row_line < INT_MIN || row_line > INT_MAX) return; tile += row_line; if (tile < INT_MIN || tile > INT_MAX) return; }
    int _total = (int)tile;
    printf("sum=%d\n", _total);
}

int main(int argc, char **argv)
{
    summarize_periods(argc, argv);
    return 0;
}
