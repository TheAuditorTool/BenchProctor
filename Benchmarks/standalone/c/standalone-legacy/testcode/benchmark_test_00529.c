// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <fcntl.h>
#include <libgen.h>

static const char *c_passthrough(const char *s) { while (*s == ' ') s++; return s; }

void batch_contacts(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = c_passthrough(user_input);
    char _bn_copy[512];
    snprintf(_bn_copy, sizeof(_bn_copy), "%s", data);
    char _bn_path[1024];
    snprintf(_bn_path, sizeof(_bn_path), "/var/app/data/%s", basename(_bn_copy));
    const char *arg = _bn_path;
    int _fd = open(arg, O_RDONLY);
    if (_fd >= 0) close(_fd);
}
