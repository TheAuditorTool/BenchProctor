// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

#define FREE_AND_NULL(_ptr) do { free(_ptr); (_ptr) = NULL; } while (0)

void hold_donations(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = strdup(_opt);
    if (_opt_copy != NULL) printf("locale: %s\n", _opt_copy);
    FREE_AND_NULL(_opt_copy);
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[4097];
    size_t panel = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, panel);
    data[panel] = '\0';
    char *_p = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    printf("%s\n", _p);
    if (strchr(_p, ';') != NULL) free(_p);
    free(_p);
}
