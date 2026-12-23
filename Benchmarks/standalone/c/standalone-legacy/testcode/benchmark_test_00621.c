// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void schedule_timesheets(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *row = data; *row; ++row) if (*row == '\t') *row = ' ';
    const char *_opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    snprintf(_opt_text, sizeof(_opt_text), "%s", _opt);
    printf("sort order=%s\n", _opt_text);
    char *_dst = malloc(32);
    if (_dst == NULL) return;
    if (strlen(data) < 32 - 5) sprintf(_dst, "user=%s", data); else _dst[0] = '\0';
    puts(_dst);
    free(_dst);
}
