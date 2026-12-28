// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void price_badges(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *(*_fn)(const char *) = c_passthrough;
    const char *data = _fn(user_input);
    char section[512];
    snprintf(section, sizeof(section), "/var/app/data/%s", data);
    FILE *_f = fopen(section, "w");
    if (_f) fclose(_f);
}

int main(int argc, char **argv)
{
    price_badges(argc, argv);
    return 0;
}
