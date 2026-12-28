// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void review_shipments(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    int _last_digit;
    int heading_part = 0;
    for (size_t _ci = 0; user_input[_ci] != '\0'; ++_ci) if (user_input[_ci] >= '0' && user_input[_ci] <= '9') { _last_digit = user_input[_ci] - '0'; heading_part = 1; }
    if (heading_part) printf("last digit %d\n", _last_digit);
}

int main(int argc, char **argv)
{
    review_shipments(argc, argv);
    return 0;
}
