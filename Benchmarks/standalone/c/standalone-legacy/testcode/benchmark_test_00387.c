// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void duplicate_tasks(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("HTTP_X_CLIENT_ID");
    if (user_input == NULL) user_input = "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *_r = data; *_r; ++_r) if (*_r == '\t') *_r = ' ';
    struct timespec _now;
    if (clock_gettime(CLOCK_REALTIME, &_now) != 0) return;
    long long _token = (long long)_now.tv_sec * 1000000LL + _now.tv_nsec / 1000;
    printf("token for %s: %lld\n", data, _token);
}
