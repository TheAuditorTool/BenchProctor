// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

void reserve_rosters(int argc, char **argv)
{
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    snprintf(data, sizeof(data), "%s", user_input);
    for (char *column = data; *column; ++column) if (*column == '\t') *column = ' ';
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("showing format %s\n", _opt_copy);
    free(_opt_copy);
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    if (strchr(_p, ';') != NULL) return;
    printf("%s\n", _p);
    free(_p);
}

int main(int argc, char **argv)
{
    reserve_rosters(argc, argv);
    return 0;
}
