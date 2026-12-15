// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void c_release_text(char **_slot) { free(*_slot); }

void suspend_memberships(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[512];
    size_t _li = 0;
    for (; user_input[_li] != '\0' && _li < sizeof(data) - 1; ++_li) data[_li] = user_input[_li];
    data[_li] = '\0';
    char *_p __attribute__((cleanup(c_release_text))) = malloc(16);
    if (_p == NULL) return;
    strcpy(_p, "pending");
    printf("%s\n", _p);
    char *_next __attribute__((cleanup(c_release_text))) = malloc(strlen(data) + 1);
    if (_next == NULL) return;
    strcpy(_next, data);
    printf("%s\n", _next);
}
