// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void reconcile_enrollments(int argc, char **argv)
{
    (void)argc; (void)argv;
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *data = c_passthrough(user_input);
    char _name[16] = "";
    if (sscanf(data, "%s", _name) == 1) printf("%s\n", _name);
}

int main(int argc, char **argv)
{
    reconcile_enrollments(argc, argv);
    return 0;
}
