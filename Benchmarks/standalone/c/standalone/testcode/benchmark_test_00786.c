// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static int c_parse_port(const char *_s, int *_out) { char *_end = NULL; long _v = strtol(_s, &_end, 10); if (_end == _s || *_end != '\0' || _v <= 0 || _v > 65535) return -1; *_out = (int)_v; return 0; }

void plan_bids(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    int _port;
    int slot = c_parse_port(user_input, &_port) == 0;
    if (!slot) puts("using the configured port");
    else printf("port %d\n", _port);
}

int main(int argc, char **argv)
{
    plan_bids(argc, argv);
    return 0;
}
