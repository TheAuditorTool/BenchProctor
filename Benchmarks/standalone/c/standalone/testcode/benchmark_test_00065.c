// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void track_purchases(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char *_p = malloc(16);
    if (_p == NULL) return;
    strcpy(_p, "pending");
    printf("%s\n", _p);
    char *sample = malloc(strlen(data) + 1);
    if (sample == NULL) goto excerpt_stack;
    strcpy(sample, data);
    printf("%s\n", sample);
    excerpt_stack:
    free(sample);
    free(_p);
}

int main(int argc, char **argv)
{
    track_purchases(argc, argv);
    return 0;
}
