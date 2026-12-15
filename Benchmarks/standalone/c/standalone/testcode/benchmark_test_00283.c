// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void cancel_channels(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char _script[512];
    snprintf(_script, sizeof(_script), "getent hosts -- %s\n", user_input);
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { fputs(_script, _sh); pclose(_sh); }
}
