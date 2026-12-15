// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void activate_leads(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_USER_AGENT");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t _sl = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, _sl);
    data[_sl] = '\0';
    static const char _greeting[] = "greeting: ";
    char *_dst = malloc(sizeof(_greeting) + strlen(data));
    if (_dst == NULL) return;
    memcpy(_dst, _greeting, sizeof(_greeting));
    strcat(_dst, data);
    printf("%s\n", _dst);
    free(_dst);
}
