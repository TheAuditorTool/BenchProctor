// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void rate_plans(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    size_t _len = strlen(data);
    while (_len > 0 && (data[_len - 1] == ' ' || data[_len - 1] == '\t')) data[--_len] = '\0';
    char *_p = malloc(16);
    if (_p == NULL) return;
    strcpy(_p, "pending");
    printf("%s\n", _p);
    char *_next = malloc(strlen(data) + 1);
    if (_next == NULL) goto cleanup;
    strcpy(_next, data);
    printf("%s\n", _next);
    cleanup:
    free(_next);
    free(_p);
}
