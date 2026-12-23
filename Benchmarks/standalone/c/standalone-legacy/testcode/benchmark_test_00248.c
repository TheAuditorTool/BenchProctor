// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void settle_column(char **portion) { free(*portion); }

void reserve_branches(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_COOKIE");
    if (user_input == NULL) user_input = "";
    char data[512];
    switch (user_input[0]) {
        case '\0':
            data[0] = '\0';
            break;
        default:
            snprintf(data, sizeof(data), "%s", user_input);
            break;
    }
    const char *_opt = getenv("HTTP_X_CLIENT_ID");
    if (_opt == NULL) _opt = "";
    char *_opt_copy __attribute__((cleanup(settle_column))) = strdup(_opt);
    if (_opt_copy != NULL) printf("client=%s\n", _opt_copy);
    char *_p = malloc(16);
    if (_p == NULL) return;
    strcpy(_p, "pending");
    printf("%s\n", _p);
    free(_p);
    _p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    printf("%s\n", _p);
    free(_p);
}
