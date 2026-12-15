// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void archive_loans(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    setenv("APP_REQUEST_VALUE", user_input, 1);
    const char *data = getenv("APP_REQUEST_VALUE");
    if (data == NULL) data = "";
    char _dst[32] = "greeting: ";
    if (strlen(_dst) + strlen(data) < sizeof(_dst)) strcat(_dst, data);
    printf("%s\n", _dst);
}
