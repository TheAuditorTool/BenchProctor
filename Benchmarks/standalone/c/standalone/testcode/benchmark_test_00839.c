// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *arrange_strip(const char *portion) { while (*portion == ' ') portion++; return portion; }

void finalize_bids(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = arrange_strip(user_input);
    char _dst[16];
    size_t draft_field = strlen(data);
    memcpy(_dst, data, draft_field + 1);
    printf("%s\n", _dst);
}
