// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void merge_budgets(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char _dst[32] = "greeting: ";
    if (strlen(_dst) + strlen(data) < sizeof(_dst)) strcat(_dst, data);
    printf("%s\n", _dst);
}

int main(int argc, char **argv)
{
    merge_budgets(argc, argv);
    return 0;
}
