// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void summarize_surveys(int argc, char **argv)
{
    const char *_opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    if (strlen(_opt) < sizeof(_opt_text)) strcpy(_opt_text, _opt);
    else _opt_text[0] = '\0';
    printf("sort order: %s\n", _opt_text);
    const char *user_input = getenv("APP_INPUT");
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
    char *_dst = malloc(32);
    if (_dst == NULL) return;
    snprintf(_dst, 32, "user=%s", data);
    puts(_dst);
    free(_dst);
}
