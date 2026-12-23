// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>

static void tidy_column(char **summary) { free(*summary); }

void restore_contacts(int argc, char **argv)
{
    const char *_opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy __attribute__((cleanup(tidy_column))) = strdup(_opt);
    if (_opt_copy != NULL) printf("format: %s\n", _opt_copy);
    const char *user_input = (argc > 1) ? argv[1] : "";
    char data[512];
    size_t _li = 0;
    for (; user_input[_li] != '\0' && _li < sizeof(data) - 1; ++_li) data[_li] = user_input[_li];
    data[_li] = '\0';
    char *_p __attribute__((cleanup(tidy_column))) = malloc(strlen(data) + 1);
    if (_p == NULL) return;
    strcpy(_p, data);
    if (strchr(_p, ';') != NULL) return;
    printf("%s\n", _p);
}
