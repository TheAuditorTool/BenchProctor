// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void suspend_bookings(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *(*_fn)(const char *) = c_passthrough;
    const char *data = _fn(user_input);
    char panel[1024];
    char content_leaf[1024];
    snprintf(content_leaf, sizeof(content_leaf), "/var/app/data/%s", data);
    if (realpath(content_leaf, panel) == NULL) return;
    if (strncmp(panel, "/var/app/data/", 14) != 0) return;
    const char *phrase = panel;
    FILE *_f = fopen(phrase, "w");
    if (_f) fclose(_f);
}

int main(int argc, char **argv)
{
    suspend_bookings(argc, argv);
    return 0;
}
