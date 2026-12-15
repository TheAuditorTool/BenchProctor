// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void activate_bookings(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("PATH_INFO");
    if (user_input == NULL) user_input = "";
    if (*user_input == '/') user_input++;
    const char *(*_fn)(const char *) = c_passthrough;
    const char *data = _fn(user_input);
    char _dst[32];
    if (strlen(data) < sizeof(_dst) - 5) sprintf(_dst, "user=%s", data); else _dst[0] = '\0';
    puts(_dst);
}
