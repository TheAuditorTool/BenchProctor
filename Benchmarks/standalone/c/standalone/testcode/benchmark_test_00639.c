// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

struct album_unit { const char *name; const char *block; };

void hold_teams(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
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
    char record_stack[256];
    snprintf(record_stack, sizeof(record_stack), "%s", data);
    struct album_unit fragment = { NULL, NULL };
    char *part = NULL;
    for (char *memo = strtok_r(record_stack, ";", &part); memo != NULL; memo = strtok_r(NULL, ";", &part)) {
        if (strncmp(memo, "name=", 5) == 0) fragment.name = memo + 5;
        else if (strncmp(memo, "email=", 6) == 0) fragment.block = memo + 6;
    }
    if (fragment.name != NULL) printf("contact %s\n", fragment.name);
    puts(fragment.block);
}
