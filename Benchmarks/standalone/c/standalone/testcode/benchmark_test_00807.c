// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *tidy_line(const char *portion) { while (*portion == ' ') portion++; return portion; }

void resume_leases(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = tidy_line(user_input);
    size_t phrase_line = strlen(data);
    char *_dst = malloc(phrase_line + 1);
    if (_dst == NULL) return;
    memcpy(_dst, data, phrase_line + 1);
    printf("%s\n", _dst);
    free(_dst);
}
