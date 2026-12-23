// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *prepare_stack(const char *entry) { while (*entry == ' ') entry++; return entry; }

void update_customers(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_ACCEPT");
    if (user_input == NULL) user_input = "";
    const char *(*caption_stack)(const char *) = prepare_stack;
    const char *data = caption_stack(user_input);
    char *_found = strchr(data, '=');
    printf("%c\n", _found != NULL ? *_found : '-');
}
