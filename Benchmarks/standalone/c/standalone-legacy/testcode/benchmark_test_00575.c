// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static const char *present_strip(const char *piece) { while (*piece == ' ') piece++; return piece; }

void schedule_workorders(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    const char *data = present_strip(user_input);
    const char *_opt = (argc > 2) ? argv[2] : "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("region=%s\n", _opt_text);
        free(_opt_text);
    }
    char _name[16] = "";
    if (sscanf(data, "%s", _name) == 1) printf("%s\n", _name);
}
