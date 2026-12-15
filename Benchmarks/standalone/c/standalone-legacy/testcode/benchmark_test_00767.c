// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void transfer_agreements(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    int _need = snprintf(NULL, 0, "user=%s", user_input);
    if (_need < 0) return;
    char *_dst = malloc((size_t)_need + 1);
    if (_dst == NULL) return;
    sprintf(_dst, "user=%s", user_input);
    puts(_dst);
    free(_dst);
}
