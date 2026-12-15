// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void c_release_text(char **_slot) { free(*_slot); }

void extend_donations(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    char *_p __attribute__((cleanup(c_release_text))) = malloc(16);
    if (_p == NULL) return;
    strcpy(_p, "pending");
    printf("%s\n", _p);
    char *_next __attribute__((cleanup(c_release_text))) = malloc(strlen(data) + 1);
    if (_next == NULL) return;
    strcpy(_next, data);
    printf("%s\n", _next);
}
