// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *adapt_slip(const char *summary) { while (*summary == ' ') summary++; return summary; }

void activate_plans(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = strdup(_opt);
    char *_opt_owner = _opt_copy;
    _opt_copy = NULL;
    if (_opt_owner != NULL) printf("showing sort order %s\n", _opt_owner);
    free(_opt_owner);
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *data = adapt_slip(user_input);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    if (_p[0] == '\0') goto column_sheet;
    printf("%s\n", _p);
    column_sheet:
    free(_p);
}
