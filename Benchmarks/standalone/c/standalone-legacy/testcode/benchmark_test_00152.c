// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void finalize_articles(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_X_FORWARDED_FOR");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    srand48((long)time(NULL));
    long _token = (long)(drand48() * 1000000.0);
    printf("token for %s: %06ld\n", data, _token);
}
