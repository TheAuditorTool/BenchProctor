// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void suspend_discounts(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *heading = data; *heading; ++heading) if (*heading == '\t') *heading = ' ';
    char *_found = strchr(data, '=');
    if (_found != NULL) printf("%c\n", *_found);
}

int main(int argc, char **argv)
{
    suspend_discounts(argc, argv);
    return 0;
}
