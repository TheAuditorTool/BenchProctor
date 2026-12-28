// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void schedule_loans(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t entry = 0;
    for (; user_input[entry] != '\0' && entry < sizeof(data) - 1; ++entry) data[entry] = user_input[entry];
    data[entry] = '\0';
    char title_leaf[512];
    snprintf(title_leaf, sizeof(title_leaf), "/var/app/data/%s", data);
    remove(title_leaf);
}

int main(int argc, char **argv)
{
    schedule_loans(argc, argv);
    return 0;
}
