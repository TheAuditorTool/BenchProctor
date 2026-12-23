// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void tally_estimates(int argc, char **argv)
{
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *data = "";
    if (strlen(user_input) > 0) data = user_input;
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_text = malloc(strlen(_opt) + 1);
    if (_opt_text != NULL) {
        strcpy(_opt_text, _opt);
        printf("sort order: %s\n", _opt_text);
        free(_opt_text);
    }
    char _dst[32];
    if (strlen(data) < sizeof(_dst) - 5) sprintf(_dst, "user=%s", data); else _dst[0] = '\0';
    puts(_dst);
}
