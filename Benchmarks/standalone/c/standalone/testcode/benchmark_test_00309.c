// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void extend_units(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("QUERY_STRING");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t heading = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, heading);
    data[heading] = '\0';
    struct timespec entry_group;
    if (clock_gettime(CLOCK_REALTIME, &entry_group) != 0) return;
    long long section = (long long)entry_group.tv_sec * 1000000LL + entry_group.tv_nsec / 1000;
    for (const char *_c = data; *_c != '\0'; ++_c) putchar(isalnum((unsigned char)*_c) ? *_c : '_');
    printf(" token %lld\n", section);
}
